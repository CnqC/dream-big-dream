import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ZodError } from 'zod';
import {
  createDefaultSnapshot,
  DreamBigDreamDB,
  loadLocalSnapshot,
  PRIMARY_SNAPSHOT_ID,
  saveLocalSnapshot,
} from '../../src/db/learning-db';
import {
  buildMentorCheckinMarkdown,
  decodeUtf8Base64,
  encodeUtf8Base64,
  mergeLearningStates,
  pullStateFromGitHub,
  pushStateToGitHub,
  validateExternalScrapeUrl,
} from '../../src/lib/github-sync';
import type {
  CompetencySpec,
  CuratedSource,
  GitHubSyncConfig,
  LearningStateSnapshot,
  TaskSpec,
} from '../../src/schemas/learning.schema';
import {
  computeCompetencyLevel,
  getAllSources,
  isTaskDeferrableInMode,
  useLearningStore,
} from '../../src/stores/useLearningStore';

const SAMPLE_TASKS: TaskSpec[] = [
  {
    id: 'B1-T01',
    boardId: 'BOARD-01',
    weekNumber: 1,
    title: 'Thiết lập uv, Python 3.12 & Cấu trúc dữ liệu cốt lõi',
    priority: 'P0',
    estimatedHours: '4h',
    daytimeSlice: 'Đọc docs Python Data Structures & ghi chú',
    eveningSlice: 'Tự gõ tay module task_registry.py + pytest',
    learningObjective: 'Làm chủ list/dict/set comprehension và typing chuẩn Python 3.12',
    prerequisites: [],
    instructions: ['Khởi tạo project với uv init', 'Viết unit test với pytest'],
    practicalExercise: 'Xây dựng bộ lọc task in-memory có type hints đầy đủ',
    twistChallenge: 'Tối ưu tra cứu O(1) bằng dict index khi danh sách lên 50,000 bản ghi',
    expectedOutput: '100% pytest xanh và mypy strict không báo lỗi',
    acceptanceCriteria: ['Không dùng AI autocomplete', 'Có đủ docstring và type hints'],
    sourceIds: ['SRC-01'],
    competencyIds: ['COMP-PY'],
  },
  {
    id: 'B1-T02',
    boardId: 'BOARD-01',
    weekNumber: 1,
    title: 'Pydantic v2 Validation & JSON Schema Contract',
    priority: 'P1',
    estimatedHours: '4h',
    daytimeSlice: 'Đọc Pydantic v2 Models & Validators',
    eveningSlice: 'Viết schema kiểm chứng đầu vào Tool Call',
    learningObjective: 'Chặn dữ liệu bẩn từ LLM bằng Pydantic v2 BaseModel',
    prerequisites: ['B1-T01'],
    instructions: ['Định nghĩa BaseModel', 'Viết field_validator'],
    practicalExercise: 'Parse và chuẩn hóa payload JSON bất kỳ từ LLM',
    twistChallenge: 'Xử lý lỗi ValidationError và sinh prompt tự sửa lỗi (self-correction)',
    expectedOutput: 'Bộ validator chịu lỗi kèm 6 test cases biên',
    acceptanceCriteria: ['Không dùng Any', 'Test đủ trường hợp thiếu field'],
    sourceIds: ['SRC-02'],
    competencyIds: ['COMP-PY'],
  },
];

const SAMPLE_COMPETENCIES: CompetencySpec[] = [
  {
    id: 'COMP-PY',
    name: 'Modern Python 3.12 & Typed Data Contracts',
    baselineLevel: 1.0,
    targetLevel: 3.0,
    evidenceRequired: 'Repo personal-workforce vượt qua pytest & ruff/mypy',
    assessmentMethod: 'Tự gõ lại schema + vượt Twist Challenge không cần gợi ý',
    completionCriteria: 'Đạt tối thiểu 3.0/4.0 trước khi qua Gate M1',
    linkedBoardIds: ['BOARD-01'],
  },
];

const SAMPLE_CURATED_SOURCE: CuratedSource = {
  id: 'SRC-01',
  title: 'Python 3.12 Official Tutorial — Data Structures',
  url: 'https://docs.python.org/3/tutorial/datastructures.html',
  provider: 'docs.python.org',
  boardId: 'BOARD-01',
  taskIds: ['B1-T01'],
  weekNumbers: [1],
  priority: 'P0',
  estimatedReadMinutes: 25,
  guidedPointerVi: 'Tập trung mục 5.1 (Lists), 5.4 (Sets) và 5.5 (Dictionaries).',
  skipNoteVi: 'Có thể lướt nhanh phần 5.8 Comparing Sequences.',
  coreTakeawaysVi: ['Dict lookup đạt O(1) trung bình', 'List comprehension gọn và rõ'],
  scrapedMarkdown: '# Data Structures\n\nDictionaries are indexed by keys.',
  glossary: [{ term: 'Comprehension', meaningVi: 'Cú pháp tạo nhanh tập hợp từ iterable' }],
  scrapedAt: '2026-12-08T06:00:00.000Z',
  isCustom: false,
};

describe('DreamBigDream Learning Engine, Sync & Persistence', () => {
  beforeEach(() => {
    useLearningStore.setState({
      initialized: true,
      snapshot: createDefaultSnapshot('2026-12-08T07:00:00.000Z'),
      syncStatus: 'idle',
      syncMessage: '',
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('1. encodes and decodes UTF-8 Base64 losslessly for Vietnamese diacritics and multi-line JSON', () => {
    const vietnameseText =
      'Tuần 01 — Kỷ luật Thép: Tự gõ tay 100% vòng lặp Agentic Loop, xử lý tiếng Việt có dấu (ă, â, đ, ê, ô, ơ, ư, ỹ) & ký hiệu → không vỡ chữ!';
    const encoded = encodeUtf8Base64(vietnameseText);
    // Simulate GitHub Contents API wrapping base64 lines every 60 characters
    const githubWrapped = encoded.replace(/(.{60})/g, '$1\n');
    const decoded = decodeUtf8Base64(githubWrapped);

    expect(decoded).toBe(vietnameseText);
  });

  it('2. merges learning states across Daytime Laptop and Evening Home PC without losing either task', () => {
    const base = createDefaultSnapshot('2026-12-08T06:50:00.000Z');

    const laptopDaytime: LearningStateSnapshot = {
      ...base,
      updatedAt: '2026-12-08T10:30:00.000Z',
      currentWeek: 1,
      resumeBreadcrumb: 'Trưa trên Laptop: Đã đọc xong Python Data Structures',
      taskProgress: {
        'B1-T01': {
          taskId: 'B1-T01',
          masteryLevel: 3,
          confidence: 'solid',
          daytimeDone: true,
          eveningDone: false,
          twistPassed: false,
          evidenceLinkOrLog: 'commit a1b2c3d',
          pitfallNote: 'Cẩn thận mutable default argument trong Python',
          updatedAt: '2026-12-08T10:30:00.000Z',
        },
      },
      sourceProgress: {
        'SRC-01': {
          sourceId: 'SRC-01',
          status: 'digested',
          personalNote: 'Đã ghi chú độ phức tạp O(1) của dict',
          updatedAt: '2026-12-08T10:15:00.000Z',
        },
      },
      parkedIdeas: [
        ...base.parkedIdeas,
        {
          id: 'idea-laptop-1',
          title: 'Thử nghiệm ग्राफ memory với Neo4j',
          category: 'tech_tool',
          unlockGate: 'Sau Board 05',
          note: 'Chỉ xem sau khi xong v1.0',
          createdAt: '2026-12-08T10:20:00.000Z',
        },
      ],
    };

    const homePcEvening: LearningStateSnapshot = {
      ...base,
      updatedAt: '2026-12-08T21:45:00.000Z',
      currentWeek: 2,
      weeklyBudgetMode: 'standard_10_12',
      resumeBreadcrumb: 'Tối trên PC nhà: Hoàn thành Pydantic v2 Validator & chuẩn bị sang Tuần 2',
      taskProgress: {
        'B1-T02': {
          taskId: 'B1-T02',
          masteryLevel: 4,
          confidence: 'solid',
          daytimeDone: true,
          eveningDone: true,
          twistPassed: true,
          evidenceLinkOrLog: 'commit f7e8d9c — 6/6 pytest pass',
          pitfallNote: 'Dùng model_validate thay vì parse_obj cũ của v1',
          updatedAt: '2026-12-08T21:45:00.000Z',
        },
      },
      sourceProgress: {
        'SRC-02': {
          sourceId: 'SRC-02',
          status: 'skimmed',
          personalNote: 'Đọc nhanh phần field_validator',
          updatedAt: '2026-12-08T20:30:00.000Z',
        },
      },
      parkedIdeas: [
        ...base.parkedIdeas,
        {
          id: 'idea-pc-1',
          title: 'Tích hợp Telegram Bot cho Personal Workforce',
          category: 'feature_idea',
          unlockGate: 'Sau Gate M4',
          note: 'Ý tưởng hay nhưng khóa lại chờ xong core',
          createdAt: '2026-12-08T21:10:00.000Z',
        },
      ],
    };

    const merged = mergeLearningStates(laptopDaytime, homePcEvening);

    // Both Task A (Laptop) and Task B (Home PC) are preserved!
    expect(merged.taskProgress['B1-T01']?.masteryLevel).toBe(3);
    expect(merged.taskProgress['B1-T02']?.masteryLevel).toBe(4);
    expect(merged.sourceProgress['SRC-01']?.status).toBe('digested');
    expect(merged.sourceProgress['SRC-02']?.status).toBe('skimmed');

    // Newer snapshot scalars win
    expect(merged.currentWeek).toBe(2);
    expect(merged.weeklyBudgetMode).toBe('standard_10_12');
    expect(merged.resumeBreadcrumb).toContain('Tối trên PC nhà');

    // Parked ideas deduplicated by ID while preserving unique additions from both devices
    const ideaIds = merged.parkedIdeas.map((item) => item.id);
    expect(ideaIds).toContain('idea-seed-01');
    expect(ideaIds).toContain('idea-laptop-1');
    expect(ideaIds).toContain('idea-pc-1');
    expect(new Set(ideaIds).size).toBe(ideaIds.length);
  });

  it('3. computes competency levels from baseline + mastery >= 2..4 rounded to 0.5 and honors manual overrides', () => {
    const snap = createDefaultSnapshot('2026-12-08T08:00:00.000Z');

    // Mastery < 2 contributes 0 growth above baseline (1.0)
    snap.taskProgress['B1-T01'] = {
      taskId: 'B1-T01',
      masteryLevel: 1,
      confidence: 'needs_review',
      daytimeDone: true,
      eveningDone: false,
      twistPassed: false,
      evidenceLinkOrLog: '',
      pitfallNote: '',
      updatedAt: '2026-12-08T08:10:00.000Z',
    };
    expect(
      computeCompetencyLevel('COMP-PY', snap, SAMPLE_TASKS, SAMPLE_COMPETENCIES),
    ).toBe(1.0);

    // B1-T01 at mastery 4 (credit 1.0) + B1-T02 at mastery 2 (credit 0.5) => avg 0.75 => 1.0 + 2.0 * 0.75 = 2.5
    snap.taskProgress['B1-T01'].masteryLevel = 4;
    snap.taskProgress['B1-T02'] = {
      taskId: 'B1-T02',
      masteryLevel: 2,
      confidence: 'needs_review',
      daytimeDone: true,
      eveningDone: true,
      twistPassed: false,
      evidenceLinkOrLog: '',
      pitfallNote: '',
      updatedAt: '2026-12-08T09:00:00.000Z',
    };
    expect(
      computeCompetencyLevel('COMP-PY', snap, SAMPLE_TASKS, SAMPLE_COMPETENCIES),
    ).toBe(2.5);

    // Manual override takes strict priority
    const withOverride: LearningStateSnapshot = {
      ...snap,
      competencyOverrides: { 'COMP-PY': 3.5 },
    };
    expect(
      computeCompetencyLevel(
        'COMP-PY',
        withOverride,
        SAMPLE_TASKS,
        SAMPLE_COMPETENCIES,
      ),
    ).toBe(3.5);
  });

  it('4. evaluates isTaskDeferrableInMode accurately across all 3 weekly time-budget modes', () => {
    // busy_8_10: only P0 mandatory, P1/P2/P3 deferrable
    expect(isTaskDeferrableInMode('P0', 'busy_8_10')).toBe(false);
    expect(isTaskDeferrableInMode('P1', 'busy_8_10')).toBe(true);
    expect(isTaskDeferrableInMode('P2', 'busy_8_10')).toBe(true);
    expect(isTaskDeferrableInMode('P3', 'busy_8_10')).toBe(true);

    // standard_10_12: P0/P1 mandatory, P2/P3 deferrable
    expect(isTaskDeferrableInMode('P0', 'standard_10_12')).toBe(false);
    expect(isTaskDeferrableInMode('P1', 'standard_10_12')).toBe(false);
    expect(isTaskDeferrableInMode('P2', 'standard_10_12')).toBe(true);
    expect(isTaskDeferrableInMode('P3', 'standard_10_12')).toBe(true);

    // optimal_15_18: P0/P1/P2 active, only P3 deferrable
    expect(isTaskDeferrableInMode('P0', 'optimal_15_18')).toBe(false);
    expect(isTaskDeferrableInMode('P1', 'optimal_15_18')).toBe(false);
    expect(isTaskDeferrableInMode('P2', 'optimal_15_18')).toBe(false);
    expect(isTaskDeferrableInMode('P3', 'optimal_15_18')).toBe(true);
  });

  it('5. builds Socratic 45-Minute Timebox Mentor Check-in Markdown with anti-spoiler guardrails', () => {
    const snapshot = createDefaultSnapshot('2026-12-08T14:00:00.000Z');
    snapshot.currentWeek = 1;
    snapshot.taskProgress['B1-T02'] = {
      taskId: 'B1-T02',
      masteryLevel: 2,
      confidence: 'stuck',
      daytimeDone: true,
      eveningDone: false,
      twistPassed: false,
      evidenceLinkOrLog: 'pytest tests/test_schema.py',
      pitfallNote: 'Nested dict không tự ép kiểu sang model con',
      updatedAt: '2026-12-08T14:00:00.000Z',
    };

    const markdown = buildMentorCheckinMarkdown({
      snapshot,
      task: SAMPLE_TASKS[1],
      traceback: 'pydantic_core._pydantic_core.ValidationError: 1 validation error for ToolCall',
      hypothesis: 'Em nghi field arguments đang là chuỗi JSON thay vì dict đã parse.',
      triedWhat: 'Đã in type(payload["arguments"]) và thử viết @field_validator(mode="before").',
    });

    expect(markdown).toContain('45-Minute Timebox');
    expect(markdown).toContain('BOARD-01');
    expect(markdown).toContain('[B1-T02]');
    expect(markdown).toContain('2/4');
    expect(markdown).toContain('ValidationError');
    expect(markdown).toContain('chuỗi JSON thay vì dict');
    expect(markdown).toContain('TUYỆT ĐỐI KHÔNG giải hộ');
  });

  it('6. saves and loads snapshots reliably in Dexie IndexedDB and handles corrupted payloads safely', async () => {
    const isolatedDb = new DreamBigDreamDB(`TestDreamBigDreamDB_${Date.now()}`);
    const snapshot = createDefaultSnapshot('2026-12-08T15:00:00.000Z');
    snapshot.currentWeek = 4;
    snapshot.activeBlockerNote = 'Đang kiểm thử retry exponential backoff cho LLM API';

    await saveLocalSnapshot(snapshot, isolatedDb);
    const loaded = await loadLocalSnapshot(isolatedDb);

    expect(loaded).not.toBeNull();
    expect(loaded?.currentWeek).toBe(4);
    expect(loaded?.activeBlockerNote).toBe(
      'Đang kiểm thử retry exponential backoff cho LLM API',
    );

    // Corrupting the payload in IndexedDB should safely return null rather than crashing
    await isolatedDb.snapshots.put({
      id: PRIMARY_SNAPSHOT_ID,
      payload: { broken: true } as unknown as LearningStateSnapshot,
      savedAt: '2026-12-08T16:00:00.000Z',
    });
    const afterCorrupt = await loadLocalSnapshot(isolatedDb);
    expect(afterCorrupt).toBeNull();

    await isolatedDb.delete();
  });

  it('7. rejects malformed JSON imports via Zod and preserves roundtrip export/import integrity', () => {
    useLearningStore.getState().setCurrentWeek(6);
    const exported = useLearningStore.getState().exportSnapshotJson();

    // Syntax error JSON
    expect(() =>
      useLearningStore.getState().importSnapshotJson('{ invalid json'),
    ).toThrow();
    expect(useLearningStore.getState().syncStatus).toBe('error');

    // Schema violation JSON (invalid schemaVersion & week out of 1..24 range)
    const invalidPayload = JSON.stringify({
      schemaVersion: 2,
      currentWeek: 99,
      weeklyBudgetMode: 'unknown_mode',
    });
    expect(() =>
      useLearningStore.getState().importSnapshotJson(invalidPayload),
    ).toThrow(ZodError);

    // Existing valid store state must remain intact at week 6
    expect(useLearningStore.getState().snapshot.currentWeek).toBe(6);

    // Mutate to week 1, then restore week 6 from exported JSON
    useLearningStore.getState().setCurrentWeek(1);
    const restored = useLearningStore
      .getState()
      .importSnapshotJson(exported, 'replace');
    expect(restored.currentWeek).toBe(6);
    expect(useLearningStore.getState().snapshot.currentWeek).toBe(6);
  });

  it('8. deduplicates curated and custom sources by ID in getAllSources', () => {
    const snapshot = createDefaultSnapshot('2026-12-08T17:00:00.000Z');
    const customNew: CuratedSource = {
      ...SAMPLE_CURATED_SOURCE,
      id: 'CUSTOM-LANGGRAPH',
      title: 'LangGraph Persistence & Checkpointers',
      url: 'https://langchain-ai.github.io/langgraph/concepts/persistence/',
      isCustom: true,
    };
    const customOverride: CuratedSource = {
      ...SAMPLE_CURATED_SOURCE,
      id: 'SRC-01',
      guidedPointerVi: 'Ghi chú cá nhân hóa mới cập nhật cho SRC-01',
      isCustom: true,
    };

    snapshot.customSources = [customNew, customOverride];
    const combined = getAllSources(snapshot, [SAMPLE_CURATED_SOURCE]);

    expect(combined).toHaveLength(2);
    expect(combined.find((s) => s.id === 'SRC-01')?.guidedPointerVi).toBe(
      'Ghi chú cá nhân hóa mới cập nhật cho SRC-01',
    );
    expect(combined.find((s) => s.id === 'CUSTOM-LANGGRAPH')?.isCustom).toBe(
      true,
    );
  });

  it('9. blocks localhost, private IPs, cloud metadata, and non-HTTP protocols in validateExternalScrapeUrl', () => {
    expect(() => validateExternalScrapeUrl('http://localhost:5173/secret')).toThrow();
    expect(() => validateExternalScrapeUrl('http://127.0.0.1:8080/api')).toThrow();
    expect(() =>
      validateExternalScrapeUrl('http://169.254.169.254/latest/meta-data/'),
    ).toThrow();
    expect(() => validateExternalScrapeUrl('http://192.168.1.1/router')).toThrow();
    expect(() => validateExternalScrapeUrl('http://10.0.0.42/internal')).toThrow();
    expect(() => validateExternalScrapeUrl('http://172.20.0.5/cluster')).toThrow();
    expect(() => validateExternalScrapeUrl('http://[::1]:3000/')).toThrow();
    expect(() => validateExternalScrapeUrl('file:///etc/passwd')).toThrow();

    expect(
      validateExternalScrapeUrl('https://docs.python.org/3/library/asyncio.html'),
    ).toBe('https://docs.python.org/3/library/asyncio.html');
  });

  it('10. pulls and pushes Vietnamese LearningStateSnapshot through GitHub Contents REST API', async () => {
    const remoteSnapshot = createDefaultSnapshot('2026-12-08T18:00:00.000Z');
    remoteSnapshot.resumeBreadcrumb =
      'Đồng bộ tiếng Việt chuẩn UTF-8 qua GitHub Contents API';
    const encodedRemote = encodeUtf8Base64(JSON.stringify(remoteSnapshot));

    const fetchMock = vi.fn(
      async (_input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const method = init?.method ?? 'GET';
        if (method === 'GET') {
          return new Response(
            JSON.stringify({
              sha: 'sha-existing-123',
              encoding: 'base64',
              content: encodedRemote,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          );
        }
        return new Response(
          JSON.stringify({
            content: { sha: 'sha-next-456' },
            commit: { html_url: 'https://github.com/CnqC/dream-big-dream/commit/sha-next-456' },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      },
    );
    vi.stubGlobal('fetch', fetchMock);

    const config: GitHubSyncConfig = {
      owner: 'CnqC',
      repo: 'dream-big-dream',
      branch: 'main',
      token: 'mock-sync-bearer-token-for-unit-test',
      autoSync: false,
    };

    const pulled = await pullStateFromGitHub(config);
    expect(pulled?.sha).toBe('sha-existing-123');
    expect(pulled?.snapshot.resumeBreadcrumb).toBe(
      'Đồng bộ tiếng Việt chuẩn UTF-8 qua GitHub Contents API',
    );

    const pushResult = await pushStateToGitHub(config, remoteSnapshot);
    expect(pushResult.sha).toBe('sha-next-456');
    expect(fetchMock).toHaveBeenCalledTimes(3); // 1 GET from pull + 1 GET sha + 1 PUT

    const putCallInit = fetchMock.mock.calls[2]?.[1];
    const putBody = JSON.parse(String(putCallInit?.body)) as {
      message: string;
      sha: string;
      branch: string;
      content: string;
    };
    expect(putBody.message).toBe('chore(progress): sync learning state');
    expect(putBody.sha).toBe('sha-existing-123');
    expect(putBody.branch).toBe('main');
    expect(decodeUtf8Base64(putBody.content)).toContain(
      'Đồng bộ tiếng Việt chuẩn UTF-8 qua GitHub Contents API',
    );
  });
});
