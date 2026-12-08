import { z } from 'zod';
import {
  CuratedSourceSchema,
  GitHubSyncConfigSchema,
  LearningStateSnapshotSchema,
  type BoardId,
  type CuratedSource,
  type GitHubSyncConfig,
  type LearningStateSnapshot,
  type MasteryLevel,
  type ParkedIdea,
  type SourceProgressRecord,
  type TaskProgressRecord,
  type TaskSpec,
  type WeekReflectionRecord,
} from '../schemas/learning.schema';

export const GITHUB_SYNC_STORAGE_KEY = 'dbd_github_sync_config';
export const GITHUB_STATE_FILE_PATH = 'public/data/learning-state.json';

export const DEFAULT_GITHUB_SYNC_CONFIG: GitHubSyncConfig = {
  owner: 'CnqC',
  repo: 'dream-big-dream',
  branch: 'main',
  token: '',
  autoSync: false,
};

export interface CloudScrapeInputs {
  url: string;
  title: string;
  boardId: string;
  taskId: string;
  weekNumber: string;
  priority: string;
  guidedNote: string;
}

export interface MentorCheckinParams {
  snapshot: LearningStateSnapshot;
  task?: TaskSpec;
  traceback?: string;
  hypothesis?: string;
  triedWhat?: string;
}

const GitHubFileResponseSchema = z.object({
  sha: z.string().min(1),
  content: z.string().optional(),
  encoding: z.string().optional(),
});

const GitHubPutResponseSchema = z.object({
  content: z
    .object({
      sha: z.string(),
    })
    .nullable()
    .optional(),
  commit: z
    .object({
      sha: z.string().optional(),
      html_url: z.string().optional(),
    })
    .optional(),
});

const SAFE_REPO_SEGMENT_RE = /^[A-Za-z0-9._-]+$/;
const SAFE_BRANCH_RE = /^[A-Za-z0-9._/-]+$/;

function hasLocalStorage(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadGitHubSyncConfig(): GitHubSyncConfig {
  if (!hasLocalStorage()) {
    return { ...DEFAULT_GITHUB_SYNC_CONFIG };
  }
  try {
    const raw = window.localStorage.getItem(GITHUB_SYNC_STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_GITHUB_SYNC_CONFIG };
    }
    const parsedJson: unknown = JSON.parse(raw);
    if (typeof parsedJson !== 'object' || parsedJson === null) {
      return { ...DEFAULT_GITHUB_SYNC_CONFIG };
    }
    const candidate = {
      ...DEFAULT_GITHUB_SYNC_CONFIG,
      ...(parsedJson as Record<string, unknown>),
    };
    const validated = GitHubSyncConfigSchema.safeParse(candidate);
    return validated.success ? validated.data : { ...DEFAULT_GITHUB_SYNC_CONFIG };
  } catch {
    return { ...DEFAULT_GITHUB_SYNC_CONFIG };
  }
}

export function saveGitHubSyncConfig(
  config: Partial<GitHubSyncConfig>,
): GitHubSyncConfig {
  const current = loadGitHubSyncConfig();
  const merged: GitHubSyncConfig = GitHubSyncConfigSchema.parse({
    ...current,
    ...config,
    owner: (config.owner ?? current.owner).trim() || DEFAULT_GITHUB_SYNC_CONFIG.owner,
    repo: (config.repo ?? current.repo).trim() || DEFAULT_GITHUB_SYNC_CONFIG.repo,
    branch: (config.branch ?? current.branch).trim() || DEFAULT_GITHUB_SYNC_CONFIG.branch,
    token: (config.token ?? current.token).trim(),
    autoSync: config.autoSync ?? current.autoSync,
  });

  if (hasLocalStorage()) {
    try {
      window.localStorage.setItem(GITHUB_SYNC_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota errors in private browsing mode
    }
  }
  return merged;
}

export function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const chunkSize = 0x8000;
  const binaryChunks: string[] = [];

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const slice = bytes.subarray(offset, offset + chunkSize);
    let chunk = '';
    for (let i = 0; i < slice.length; i += 1) {
      chunk += String.fromCharCode(slice[i]);
    }
    binaryChunks.push(chunk);
  }

  return btoa(binaryChunks.join(''));
}

export function decodeUtf8Base64(base64Input: string): string {
  const cleanBase64 = base64Input.replace(/\s+/g, '');
  const binary = atob(cleanBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function toTimestampMs(iso: string): number {
  const parsed = Date.parse(iso);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function pickLatestIso(candidates: string[], fallback: string): string {
  let best = fallback;
  let bestMs = toTimestampMs(fallback);
  for (const iso of candidates) {
    const ms = toTimestampMs(iso);
    if (ms > bestMs) {
      best = iso;
      bestMs = ms;
    }
  }
  return best;
}

function mergeTimestampedMap<T extends { updatedAt: string }>(
  localMap: Record<string, T>,
  remoteMap: Record<string, T>,
): Record<string, T> {
  const keys = new Set<string>([
    ...Object.keys(localMap),
    ...Object.keys(remoteMap),
  ]);
  const merged: Record<string, T> = {};

  for (const key of keys) {
    const localItem = localMap[key];
    const remoteItem = remoteMap[key];
    if (localItem && remoteItem) {
      merged[key] =
        toTimestampMs(remoteItem.updatedAt) > toTimestampMs(localItem.updatedAt)
          ? remoteItem
          : localItem;
    } else if (localItem) {
      merged[key] = localItem;
    } else if (remoteItem) {
      merged[key] = remoteItem;
    }
  }

  return merged;
}

function mergeParkedIdeas(
  olderList: ParkedIdea[],
  newerList: ParkedIdea[],
): ParkedIdea[] {
  const byId = new Map<string, ParkedIdea>();
  for (const item of olderList) {
    byId.set(item.id, item);
  }
  for (const item of newerList) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values());
}

function mergeCustomSources(
  olderList: CuratedSource[],
  newerList: CuratedSource[],
): CuratedSource[] {
  const byId = new Map<string, CuratedSource>();
  for (const item of olderList) {
    byId.set(item.id, item);
  }
  for (const item of newerList) {
    const existing = byId.get(item.id);
    if (
      !existing ||
      toTimestampMs(item.scrapedAt) >= toTimestampMs(existing.scrapedAt)
    ) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values());
}

export function mergeLearningStates(
  local: LearningStateSnapshot,
  remote: LearningStateSnapshot,
): LearningStateSnapshot {
  const isRemoteNewer =
    toTimestampMs(remote.updatedAt) > toTimestampMs(local.updatedAt);
  const newer = isRemoteNewer ? remote : local;
  const older = isRemoteNewer ? local : remote;

  const taskProgress = mergeTimestampedMap<TaskProgressRecord>(
    local.taskProgress,
    remote.taskProgress,
  );
  const sourceProgress = mergeTimestampedMap<SourceProgressRecord>(
    local.sourceProgress,
    remote.sourceProgress,
  );
  const weekReflections = mergeTimestampedMap<WeekReflectionRecord>(
    local.weekReflections,
    remote.weekReflections,
  );

  const childTimestamps: string[] = [
    local.updatedAt,
    remote.updatedAt,
    ...Object.values(taskProgress).map((item) => item.updatedAt),
    ...Object.values(sourceProgress).map((item) => item.updatedAt),
    ...Object.values(weekReflections).map((item) => item.updatedAt),
  ];

  return {
    schemaVersion: 1,
    updatedAt: pickLatestIso(childTimestamps, newer.updatedAt),
    currentWeek: newer.currentWeek,
    weeklyBudgetMode: newer.weeklyBudgetMode,
    resumeBreadcrumb: newer.resumeBreadcrumb,
    activeBlockerNote: newer.activeBlockerNote,
    taskProgress,
    sourceProgress,
    weekReflections,
    competencyOverrides: { ...newer.competencyOverrides },
    readinessChecks: { ...newer.readinessChecks },
    parkedIdeas: mergeParkedIdeas(older.parkedIdeas, newer.parkedIdeas),
    customSources: mergeCustomSources(older.customSources, newer.customSources),
  };
}

function appendLightCacheBust(relativePath: string): string {
  const isOnline =
    typeof navigator === 'undefined' ? true : navigator.onLine !== false;
  if (!isOnline) {
    return relativePath;
  }
  const bucket = Math.floor(Date.now() / 30_000);
  const separator = relativePath.includes('?') ? '&' : '?';
  return `${relativePath}${separator}v=${bucket}`;
}

export async function fetchSeedAndCustomData(): Promise<{
  seedSnapshot: LearningStateSnapshot | null;
  customSources: CuratedSource[];
}> {
  let seedSnapshot: LearningStateSnapshot | null = null;
  let customSources: CuratedSource[] = [];

  if (typeof fetch !== 'function') {
    return { seedSnapshot, customSources };
  }

  try {
    const res = await fetch(appendLightCacheBust('./data/learning-state.json'), {
      cache: 'no-cache',
    });
    if (res.ok) {
      const rawJson: unknown = await res.json();
      const parsed = LearningStateSnapshotSchema.safeParse(rawJson);
      if (parsed.success) {
        seedSnapshot = parsed.data;
      }
    }
  } catch {
    seedSnapshot = null;
  }

  try {
    const res = await fetch(appendLightCacheBust('./data/custom-sources.json'), {
      cache: 'no-cache',
    });
    if (res.ok) {
      const rawJson: unknown = await res.json();
      const parsed = z.array(CuratedSourceSchema).safeParse(rawJson);
      if (parsed.success) {
        customSources = parsed.data;
      }
    }
  } catch {
    customSources = [];
  }

  return { seedSnapshot, customSources };
}

function assertSafeGitHubCoords(config: GitHubSyncConfig): {
  owner: string;
  repo: string;
  branch: string;
} {
  const owner = config.owner.trim();
  const repo = config.repo.trim();
  const branch = config.branch.trim();

  if (!SAFE_REPO_SEGMENT_RE.test(owner) || !SAFE_REPO_SEGMENT_RE.test(repo)) {
    throw new Error('Owner hoặc tên repository GitHub không hợp lệ.');
  }
  if (!SAFE_BRANCH_RE.test(branch) || branch.includes('..')) {
    throw new Error('Tên nhánh GitHub không hợp lệ.');
  }
  return { owner, repo, branch };
}

function buildGitHubHeaders(
  token: string,
  includeJsonContentType = false,
): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const trimmedToken = token.trim();
  if (trimmedToken.length > 0) {
    headers.Authorization = `Bearer ${trimmedToken}`;
  }
  if (includeJsonContentType) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
}

export async function pullStateFromGitHub(
  config: GitHubSyncConfig,
): Promise<{ snapshot: LearningStateSnapshot; sha: string } | null> {
  const { owner, repo, branch } = assertSafeGitHubCoords(config);
  const endpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${GITHUB_STATE_FILE_PATH}?ref=${encodeURIComponent(branch)}`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: buildGitHubHeaders(config.token),
    cache: 'no-store',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Không thể tải trạng thái từ GitHub (HTTP ${response.status}). Kiểm tra repo hoặc quyền đọc của PAT.`,
    );
  }

  const rawBody: unknown = await response.json();
  const fileMeta = GitHubFileResponseSchema.parse(rawBody);
  if (!fileMeta.content) {
    throw new Error('Phản hồi GitHub Contents API không chứa trường content.');
  }

  const decodedJson = decodeUtf8Base64(fileMeta.content);
  const parsedPayload: unknown = JSON.parse(decodedJson);
  const snapshot = LearningStateSnapshotSchema.parse(parsedPayload);

  return {
    snapshot,
    sha: fileMeta.sha,
  };
}

export async function pushStateToGitHub(
  config: GitHubSyncConfig,
  snapshot: LearningStateSnapshot,
  knownSha?: string,
): Promise<{ sha: string; commitUrl?: string }> {
  const { owner, repo, branch } = assertSafeGitHubCoords(config);
  if (config.token.trim().length === 0) {
    throw new Error(
      'Cần cấu hình GitHub Fine-grained PAT (quyền Contents: Read & Write) để đẩy tiến độ lên GitHub.',
    );
  }

  const validatedSnapshot = LearningStateSnapshotSchema.parse(snapshot);
  const baseEndpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${GITHUB_STATE_FILE_PATH}`;

  let currentSha = knownSha;
  if (!currentSha) {
    const metaResponse = await fetch(
      `${baseEndpoint}?ref=${encodeURIComponent(branch)}`,
      {
        method: 'GET',
        headers: buildGitHubHeaders(config.token),
        cache: 'no-store',
      },
    );
    if (metaResponse.ok) {
      const rawMeta: unknown = await metaResponse.json();
      const parsedMeta = GitHubFileResponseSchema.safeParse(rawMeta);
      if (parsedMeta.success) {
        currentSha = parsedMeta.data.sha;
      }
    } else if (metaResponse.status !== 404) {
      throw new Error(
        `Không thể lấy SHA hiện tại từ GitHub (HTTP ${metaResponse.status}).`,
      );
    }
  }

  const prettyJson = `${JSON.stringify(validatedSnapshot, null, 2)}\n`;
  const encodedContent = encodeUtf8Base64(prettyJson);

  const putResponse = await fetch(baseEndpoint, {
    method: 'PUT',
    headers: buildGitHubHeaders(config.token, true),
    body: JSON.stringify({
      message: 'chore(progress): sync learning state',
      content: encodedContent,
      branch,
      ...(currentSha ? { sha: currentSha } : {}),
    }),
  });

  if (!putResponse.ok) {
    throw new Error(
      `Không thể ghi learning-state.json lên GitHub (HTTP ${putResponse.status}). Kiểm tra nhánh '${branch}' và quyền Contents: Write.`,
    );
  }

  const rawResult: unknown = await putResponse.json();
  const parsedResult = GitHubPutResponseSchema.safeParse(rawResult);
  const nextSha =
    parsedResult.success && parsedResult.data.content?.sha
      ? parsedResult.data.content.sha
      : currentSha ?? '';
  const commitUrl =
    parsedResult.success ? parsedResult.data.commit?.html_url : undefined;

  return { sha: nextSha, commitUrl };
}

function isBlockedPrivateIpv4(hostname: string): boolean {
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(
    hostname,
  );
  if (!ipv4Match) {
    return false;
  }
  const octets = ipv4Match.slice(1).map((part) => Number(part));
  if (octets.some((num) => Number.isNaN(num) || num < 0 || num > 255)) {
    return true;
  }

  const [a, b] = octets;
  if (a === 0 || a === 10 || a === 127) {
    return true;
  }
  if (a === 169 && b === 254) {
    return true;
  }
  if (a === 172 && b >= 16 && b <= 31) {
    return true;
  }
  if (a === 192 && b === 168) {
    return true;
  }
  if (a === 100 && b >= 64 && b <= 127) {
    return true;
  }
  if (a >= 224) {
    return true;
  }
  return false;
}

function isBlockedHostnameOrIp(rawHostname: string): boolean {
  const host = rawHostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) {
    return true;
  }
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal' ||
    host === '0.0.0.0'
  ) {
    return true;
  }

  // Block integer/hex IP representations such as http://2130706433 or http://0x7f000001
  if (/^\d+$/.test(host) || /^0x[0-9a-f]+$/i.test(host)) {
    return true;
  }

  if (isBlockedPrivateIpv4(host)) {
    return true;
  }

  // IPv6 loopback, unspecified, unique-local (fc00::/7), link-local (fe80::/10), IPv4-mapped
  if (host.includes(':')) {
    if (
      host === '::1' ||
      host === '::' ||
      host.startsWith('fe8') ||
      host.startsWith('fe9') ||
      host.startsWith('fea') ||
      host.startsWith('feb') ||
      host.startsWith('fc') ||
      host.startsWith('fd') ||
      host.startsWith('::ffff:')
    ) {
      return true;
    }
  }

  return false;
}

export function validateExternalScrapeUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error('URL cần cào không được để trống.');
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Định dạng URL không hợp lệ.');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Chỉ cho phép giao thức http:// hoặc https://.');
  }

  if (parsed.username || parsed.password) {
    throw new Error('Không cho phép URL chứa thông tin xác thực nhúng.');
  }

  if (isBlockedHostnameOrIp(parsed.hostname)) {
    throw new Error(
      'URL bị chặn vì trỏ tới localhost hoặc dải địa chỉ IP nội bộ/private.',
    );
  }

  return parsed.toString();
}

export async function dispatchCloudScrapeWorkflow(
  config: GitHubSyncConfig,
  inputs: CloudScrapeInputs,
): Promise<void> {
  const { owner, repo, branch } = assertSafeGitHubCoords(config);
  if (config.token.trim().length === 0) {
    throw new Error(
      'Cần cấu hình GitHub Fine-grained PAT (quyền Actions: Read & Write) để kích hoạt Cloud Scraper.',
    );
  }

  const safeUrl = validateExternalScrapeUrl(inputs.url);
  const endpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/actions/workflows/scrape-source.yml/dispatches`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: buildGitHubHeaders(config.token, true),
    body: JSON.stringify({
      ref: branch,
      inputs: {
        url: safeUrl,
        title: inputs.title.trim(),
        board_id: inputs.boardId.trim() || 'BOARD-01',
        task_id: inputs.taskId.trim() || 'B1-T01',
        week_number: inputs.weekNumber.trim() || '1',
        priority: inputs.priority.trim() || 'P1',
        guided_note: inputs.guidedNote.trim(),
      },
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Không thể kích hoạt workflow scrape-source.yml (HTTP ${response.status}). Kiểm tra quyền Actions: Write trên PAT.`,
    );
  }
}

const MASTERY_LABELS: Record<MasteryLevel, string> = {
  0: '0/4 — Chưa học',
  1: '1/4 — Đọc hiểu lý thuyết',
  2: '2/4 — Code được nhưng còn cần gợi ý',
  3: '3/4 — Tự gõ tay 100% không AI Autocomplete',
  4: '4/4 — Vượt Twist Challenge & Giải thích được bản chất',
};

function inferBoardFromWeek(weekNumber: number): BoardId {
  if (weekNumber <= 4) return 'BOARD-01';
  if (weekNumber <= 8) return 'BOARD-02';
  if (weekNumber <= 13) return 'BOARD-03';
  if (weekNumber <= 18) return 'BOARD-04';
  return 'BOARD-05';
}

export function buildMentorCheckinMarkdown(
  params: MentorCheckinParams,
): string {
  const { snapshot, task, traceback, hypothesis, triedWhat } = params;
  const boardId = task?.boardId ?? inferBoardFromWeek(snapshot.currentWeek);
  const progress = task ? snapshot.taskProgress[task.id] : undefined;
  const masteryLevel = (progress?.masteryLevel ?? 0) as MasteryLevel;
  const isSosMode = Boolean(
    traceback?.trim() || hypothesis?.trim() || triedWhat?.trim(),
  );

  const lines: string[] = [
    `# DreamBigDream — ${isSosMode ? 'Gói Cầu Cứu 45-Minute Timebox' : 'AI Mentor Check-in'}`,
    '',
    '## 1. Ngữ cảnh học tập hiện tại',
    `- **Board / Tuần**: \`${boardId}\` · Tuần ${snapshot.currentWeek}/24 (\`${snapshot.weeklyBudgetMode}\`)`,
    `- **Resume Breadcrumb**: ${snapshot.resumeBreadcrumb || 'Chưa cập nhật'}`,
  ];

  if (snapshot.activeBlockerNote.trim()) {
    lines.push(`- **Blocker đang ghi nhận**: ${snapshot.activeBlockerNote.trim()}`);
  }

  if (task) {
    lines.push(
      `- **Task đang thực hiện**: \`[${task.id}]\` **${task.title}** (\`${task.priority}\`)`,
      `- **Mục tiêu kỹ năng**: ${task.learningObjective}`,
      `- **Mức Mastery tự chấm**: **${MASTERY_LABELS[masteryLevel]}** (Confidence: \`${progress?.confidence ?? 'unstarted'}\`)`,
      `- **Trạng thái lát cắt**: Daytime=${progress?.daytimeDone ? 'Done' : 'Pending'} · Evening=${progress?.eveningDone ? 'Done' : 'Pending'} · Twist=${progress?.twistPassed ? 'Passed' : 'Pending'}`,
    );
    if (progress?.evidenceLinkOrLog.trim()) {
      lines.push(`- **Bằng chứng / Log**: ${progress.evidenceLinkOrLog.trim()}`);
    }
    if (progress?.pitfallNote.trim()) {
      lines.push(`- **Bẫy đã gặp (Pitfall)**: ${progress.pitfallNote.trim()}`);
    }
  }

  if (isSosMode) {
    lines.push(
      '',
      '## 2. Hồ sơ Gỡ lỗi sau 45-Minute Timebox',
      '### Traceback / Triệu chứng lỗi',
      '```text',
      traceback?.trim() || '(Chưa đính kèm traceback cụ thể)',
      '```',
      '',
      '### Giả thuyết nguyên nhân của tôi (Hypothesis)',
      hypothesis?.trim() || '(Chưa nêu giả thuyết — hãy yêu cầu tôi tự đặt giả thuyết trước!)',
      '',
      '### Những gì tôi đã tự thử trong 45 phút qua',
      triedWhat?.trim() || '(Chưa liệt kê các bước thử nghiệm)',
    );
  }

  lines.push(
    '',
    '## 3. Quy tắc phản hồi bắt buộc dành cho AI Mentor',
    '- **TUYỆT ĐỐI KHÔNG giải hộ hoặc viết sẵn đoạn code hoàn chỉnh** để tôi copy-paste.',
    '- Hãy đóng vai Senior AI Agent Engineer hướng dẫn theo phương pháp **Socratic**: chỉ ra lỗ hổng trong giả thuyết của tôi, gợi ý từ khóa/mental model hoặc đặt 1-2 câu hỏi dẫn đường để tôi tự sửa code bằng tay.',
  );

  if (task) {
    lines.push(
      `- Sau khi tôi hoàn thành, hãy kiểm tra chéo với **Twist Challenge**: *${task.twistChallenge}*`,
    );
  }

  return lines.join('\n');
}
