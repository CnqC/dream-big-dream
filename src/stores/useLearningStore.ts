import { create } from 'zustand';
import {
  BOARDS,
  COMPETENCIES,
  TASKS,
  WEEKS,
} from '../data/curriculum-data';
import { CURATED_SOURCES } from '../data/curated-sources';
import {
  createDefaultSnapshot,
  loadLocalSnapshot,
  saveLocalSnapshot,
} from '../db/learning-db';
import {
  dispatchCloudScrapeWorkflow,
  fetchSeedAndCustomData,
  loadGitHubSyncConfig,
  mergeLearningStates,
  pullStateFromGitHub,
  pushStateToGitHub,
  saveGitHubSyncConfig,
} from '../lib/github-sync';
import {
  CuratedSourceSchema,
  LearningStateSnapshotSchema,
  ParkedIdeaSchema,
  type BoardSpec,
  type CompetencySpec,
  type CuratedSource,
  type GitHubSyncConfig,
  type LearningStateSnapshot,
  type ParkedIdea,
  type SourceProgressRecord,
  type TaskPriority,
  type TaskProgressRecord,
  type TaskSpec,
  type WeeklyBudgetMode,
  type WeekReflectionRecord,
  type WeekSpec,
} from '../schemas/learning.schema';

export type ThemeMode = 'light' | 'dark';
export type ActiveView = 'cockpit' | 'skill-tree' | 'vault';
export type SyncStatus = 'idle' | 'syncing' | 'success' | 'error';

const THEME_STORAGE_KEY = 'dbd_theme';

function clampRoundHalf(value: number, min = 0, max = 4): number {
  const clamped = Math.min(max, Math.max(min, value));
  return Math.round(clamped * 2) / 2;
}

function masteryToCredit(masteryLevel: number): number {
  if (masteryLevel < 2) {
    return 0;
  }
  if (masteryLevel === 2) {
    return 0.5;
  }
  if (masteryLevel === 3) {
    return 0.75;
  }
  return 1.0;
}

export function computeCompetencyLevel(
  competencyId: string,
  snapshot: LearningStateSnapshot,
  tasks: TaskSpec[] = TASKS,
  competencies: CompetencySpec[] = COMPETENCIES,
): number {
  const manualOverride = snapshot.competencyOverrides[competencyId];
  if (typeof manualOverride === 'number' && Number.isFinite(manualOverride)) {
    return clampRoundHalf(manualOverride);
  }

  const spec = competencies.find((item) => item.id === competencyId);
  const baseline = spec ? spec.baselineLevel : 0;
  const target = spec ? Math.max(baseline, spec.targetLevel) : 4;

  const linkedTasks = tasks.filter((task) =>
    task.competencyIds.includes(competencyId),
  );
  if (linkedTasks.length === 0) {
    return clampRoundHalf(baseline);
  }

  let totalCredit = 0;
  for (const task of linkedTasks) {
    const mastery = snapshot.taskProgress[task.id]?.masteryLevel ?? 0;
    totalCredit += masteryToCredit(mastery);
  }

  const averageProgress = totalCredit / linkedTasks.length;
  const growthSpan = target > baseline ? target - baseline : 4 - baseline;
  return clampRoundHalf(baseline + growthSpan * averageProgress);
}

export function getAllSources(
  snapshot: LearningStateSnapshot,
  curated: CuratedSource[] = CURATED_SOURCES,
): CuratedSource[] {
  const deduplicated = new Map<string, CuratedSource>();
  for (const src of curated) {
    deduplicated.set(src.id, src);
  }
  for (const custom of snapshot.customSources) {
    deduplicated.set(custom.id, custom);
  }
  return Array.from(deduplicated.values());
}

export function isTaskDeferrableInMode(
  priority: TaskPriority,
  mode: WeeklyBudgetMode,
): boolean {
  switch (mode) {
    case 'busy_8_10':
      return priority !== 'P0';
    case 'standard_10_12':
      return priority === 'P2' || priority === 'P3';
    case 'optimal_15_18':
      return priority === 'P3';
  }
}

export function getBoardForWeek(
  weekNumber: number,
  boards: BoardSpec[] = BOARDS,
  weeks: WeekSpec[] = WEEKS,
): BoardSpec | undefined {
  const matchedWeek = weeks.find((week) => week.weekNumber === weekNumber);
  if (matchedWeek) {
    return boards.find((board) => board.id === matchedWeek.boardId);
  }
  return boards.find(
    (board) => weekNumber >= board.startWeek && weekNumber <= board.endWeek,
  );
}

function readInitialTheme(): ThemeMode {
  try {
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
      if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
  } catch {
    // Fallback to editorial light theme
  }
  return 'light';
}

function applyThemeToDom(theme: ThemeMode): void {
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.dataset.theme = theme;
    }
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // Ignore DOM/storage access errors in headless test environments
  }
}

export interface NewCustomSourceInput {
  id?: string;
  title: string;
  url: string;
  provider?: string;
  boardId: CuratedSource['boardId'];
  taskIds?: string[];
  weekNumbers?: number[];
  priority?: TaskPriority;
  estimatedReadMinutes?: number;
  guidedPointerVi?: string;
  skipNoteVi?: string;
  coreTakeawaysVi?: string[];
  scrapedMarkdown?: string;
  glossary?: CuratedSource['glossary'];
  scrapedAt?: string;
  isCustom?: boolean;
}

export interface TriggerCloudScrapeInput {
  url: string;
  title?: string;
  boardId?: string;
  taskId?: string;
  weekNumber?: string | number;
  priority?: string;
  guidedNote?: string;
}

export interface SaveWeekReflectionMethod {
  (
    weekNumber: number,
    patch: Partial<Omit<WeekReflectionRecord, 'weekNumber' | 'updatedAt'>>,
  ): void;
  (weekNumber: number, answers: string[], weeklyRetroNote?: string): void;
  (
    record: Omit<WeekReflectionRecord, 'updatedAt'> & { updatedAt?: string },
  ): void;
}

export interface LearningStoreState {
  initialized: boolean;
  theme: ThemeMode;
  activeView: ActiveView;
  selectedTaskId: string | null;
  selectedSourceId: string | null;
  snapshot: LearningStateSnapshot;
  syncConfig: GitHubSyncConfig;
  syncStatus: SyncStatus;
  syncMessage: string;

  hydrate: () => Promise<void>;
  setTheme: (theme: ThemeMode) => void;
  setActiveView: (view: ActiveView) => void;
  openTaskInspector: (taskId: string | null) => void;
  openSourceReader: (sourceId: string | null) => void;
  setCurrentWeek: (weekNumber: number) => void;
  setWeeklyBudgetMode: (mode: WeeklyBudgetMode) => void;
  setResumeBreadcrumb: (breadcrumb: string) => void;
  setActiveBlockerNote: (note: string) => void;
  updateTaskProgress: (
    taskId: string,
    patch: Partial<TaskProgressRecord>,
  ) => void;
  updateSourceProgress: (
    sourceId: string,
    patch: Partial<SourceProgressRecord>,
  ) => void;
  saveWeekReflection: SaveWeekReflectionMethod;
  setCompetencyOverride: (
    competencyId: string,
    level: number | null | undefined,
  ) => void;
  toggleReadinessCheck: (checkKey: string, explicitValue?: boolean) => void;
  addParkedIdea: (
    idea: Omit<ParkedIdea, 'id' | 'createdAt'> & {
      id?: string;
      createdAt?: string;
    },
  ) => void;
  removeParkedIdea: (ideaId: string) => void;
  addCustomSource: (source: NewCustomSourceInput) => CuratedSource;
  setSyncConfig: (patch: Partial<GitHubSyncConfig>) => void;
  syncWithGitHub: (mode?: 'both' | 'pull' | 'push') => Promise<void>;
  triggerCloudScrape: (inputs: TriggerCloudScrapeInput) => Promise<void>;
  exportSnapshotJson: () => string;
  importSnapshotJson: (
    rawJson: string,
    mode?: 'merge' | 'replace',
  ) => LearningStateSnapshot;
}

let autoSyncTimer: ReturnType<typeof setTimeout> | null = null;

function extractHostnameSafe(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return 'custom-source';
  }
}

export const useLearningStore = create<LearningStoreState>((set, get) => {
  const initialTheme = readInitialTheme();
  applyThemeToDom(initialTheme);

  const commitSnapshot = (nextSnapshot: LearningStateSnapshot): void => {
    set({ snapshot: nextSnapshot });
    void saveLocalSnapshot(nextSnapshot);

    const { syncConfig } = get();
    if (syncConfig.autoSync && syncConfig.token.trim().length > 0) {
      if (autoSyncTimer) {
        clearTimeout(autoSyncTimer);
      }
      autoSyncTimer = setTimeout(() => {
        void get().syncWithGitHub('both');
      }, 2500);
    }
  };

  const saveWeekReflectionImpl: SaveWeekReflectionMethod = (
    firstArg:
      | number
      | (Omit<WeekReflectionRecord, 'updatedAt'> & { updatedAt?: string }),
    secondArg?:
      | Partial<Omit<WeekReflectionRecord, 'weekNumber' | 'updatedAt'>>
      | string[],
    thirdArg?: string,
  ): void => {
    const now = new Date().toISOString();
    const prev = get().snapshot;

    let weekNumber: number;
    let answersPatch: string[] | undefined;
    let retroPatch: string | undefined;

    if (typeof firstArg === 'object' && firstArg !== null) {
      weekNumber = firstArg.weekNumber;
      answersPatch = firstArg.answers;
      retroPatch = firstArg.weeklyRetroNote;
    } else {
      weekNumber = firstArg;
      if (Array.isArray(secondArg)) {
        answersPatch = secondArg;
        retroPatch = thirdArg;
      } else if (secondArg && typeof secondArg === 'object') {
        answersPatch = secondArg.answers;
        retroPatch = secondArg.weeklyRetroNote;
      }
    }

    const clampedWeek = Math.min(24, Math.max(1, Math.round(weekNumber)));
    const key = String(clampedWeek);
    const existing: WeekReflectionRecord = prev.weekReflections[key] ?? {
      weekNumber: clampedWeek,
      answers: [],
      weeklyRetroNote: '',
      updatedAt: now,
    };

    const updatedRecord: WeekReflectionRecord = {
      weekNumber: clampedWeek,
      answers: answersPatch !== undefined ? [...answersPatch] : existing.answers,
      weeklyRetroNote:
        retroPatch !== undefined ? retroPatch : existing.weeklyRetroNote,
      updatedAt: now,
    };

    commitSnapshot({
      ...prev,
      updatedAt: now,
      weekReflections: {
        ...prev.weekReflections,
        [key]: updatedRecord,
      },
    });
  };

  return {
    initialized: false,
    theme: initialTheme,
    activeView: 'cockpit',
    selectedTaskId: null,
    selectedSourceId: null,
    snapshot: createDefaultSnapshot(),
    syncConfig: loadGitHubSyncConfig(),
    syncStatus: 'idle',
    syncMessage: '',

    hydrate: async () => {
      const currentTheme = readInitialTheme();
      applyThemeToDom(currentTheme);
      const syncConfig = loadGitHubSyncConfig();

      const [localSnapshot, { seedSnapshot, customSources }] = await Promise.all([
        loadLocalSnapshot(),
        fetchSeedAndCustomData(),
      ]);

      let merged: LearningStateSnapshot;
      if (localSnapshot && seedSnapshot) {
        merged = mergeLearningStates(localSnapshot, seedSnapshot);
      } else if (localSnapshot) {
        merged = localSnapshot;
      } else if (seedSnapshot) {
        merged = seedSnapshot;
      } else {
        merged = createDefaultSnapshot(new Date().toISOString());
      }

      if (customSources.length > 0) {
        const byId = new Map<string, CuratedSource>();
        for (const item of merged.customSources) {
          byId.set(item.id, item);
        }
        for (const remoteCustom of customSources) {
          byId.set(remoteCustom.id, remoteCustom);
        }
        merged = {
          ...merged,
          customSources: Array.from(byId.values()),
        };
      }

      await saveLocalSnapshot(merged);
      set({
        theme: currentTheme,
        syncConfig,
        snapshot: merged,
        initialized: true,
      });
    },

    setTheme: (theme) => {
      applyThemeToDom(theme);
      set({ theme });
    },

    setActiveView: (view) => {
      set({ activeView: view });
    },

    openTaskInspector: (taskId) => {
      set({ selectedTaskId: taskId });
    },

    openSourceReader: (sourceId) => {
      set({ selectedSourceId: sourceId });
    },

    setCurrentWeek: (weekNumber) => {
      const clamped = Math.min(24, Math.max(1, Math.round(weekNumber)));
      const now = new Date().toISOString();
      const prev = get().snapshot;
      commitSnapshot({
        ...prev,
        updatedAt: now,
        currentWeek: clamped,
      });
    },

    setWeeklyBudgetMode: (mode) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      commitSnapshot({
        ...prev,
        updatedAt: now,
        weeklyBudgetMode: mode,
      });
    },

    setResumeBreadcrumb: (breadcrumb) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      commitSnapshot({
        ...prev,
        updatedAt: now,
        resumeBreadcrumb: breadcrumb,
      });
    },

    setActiveBlockerNote: (note) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      commitSnapshot({
        ...prev,
        updatedAt: now,
        activeBlockerNote: note,
      });
    },

    updateTaskProgress: (taskId, patch) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      const existing: TaskProgressRecord = prev.taskProgress[taskId] ?? {
        taskId,
        masteryLevel: 0,
        confidence: 'unstarted',
        daytimeDone: false,
        eveningDone: false,
        twistPassed: false,
        evidenceLinkOrLog: '',
        pitfallNote: '',
        updatedAt: now,
      };

      const nextRecord: TaskProgressRecord = {
        ...existing,
        ...patch,
        taskId,
        updatedAt: now,
      };

      commitSnapshot({
        ...prev,
        updatedAt: now,
        taskProgress: {
          ...prev.taskProgress,
          [taskId]: nextRecord,
        },
      });
    },

    updateSourceProgress: (sourceId, patch) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      const existing: SourceProgressRecord = prev.sourceProgress[sourceId] ?? {
        sourceId,
        status: 'unread',
        personalNote: '',
        updatedAt: now,
      };

      const nextRecord: SourceProgressRecord = {
        ...existing,
        ...patch,
        sourceId,
        updatedAt: now,
      };

      commitSnapshot({
        ...prev,
        updatedAt: now,
        sourceProgress: {
          ...prev.sourceProgress,
          [sourceId]: nextRecord,
        },
      });
    },

    saveWeekReflection: saveWeekReflectionImpl,

    setCompetencyOverride: (competencyId, level) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      const nextOverrides = { ...prev.competencyOverrides };
      if (level === null || level === undefined) {
        delete nextOverrides[competencyId];
      } else {
        nextOverrides[competencyId] = clampRoundHalf(level);
      }

      commitSnapshot({
        ...prev,
        updatedAt: now,
        competencyOverrides: nextOverrides,
      });
    },

    toggleReadinessCheck: (checkKey, explicitValue) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      const nextVal =
        explicitValue !== undefined
          ? explicitValue
          : !Boolean(prev.readinessChecks[checkKey]);

      commitSnapshot({
        ...prev,
        updatedAt: now,
        readinessChecks: {
          ...prev.readinessChecks,
          [checkKey]: nextVal,
        },
      });
    },

    addParkedIdea: (idea) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      const created: ParkedIdea = ParkedIdeaSchema.parse({
        id:
          idea.id?.trim() ||
          `idea-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        title: idea.title.trim(),
        category: idea.category,
        unlockGate: idea.unlockGate.trim(),
        note: idea.note.trim(),
        createdAt: idea.createdAt ?? now,
      });

      const filtered = prev.parkedIdeas.filter((item) => item.id !== created.id);
      commitSnapshot({
        ...prev,
        updatedAt: now,
        parkedIdeas: [created, ...filtered],
      });
    },

    removeParkedIdea: (ideaId) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      commitSnapshot({
        ...prev,
        updatedAt: now,
        parkedIdeas: prev.parkedIdeas.filter((item) => item.id !== ideaId),
      });
    },

    addCustomSource: (sourceInput) => {
      const now = new Date().toISOString();
      const prev = get().snapshot;
      const validated: CuratedSource = CuratedSourceSchema.parse({
        id:
          sourceInput.id?.trim() ||
          `CUSTOM-${Date.now().toString(36).toUpperCase()}`,
        title: sourceInput.title.trim(),
        url: sourceInput.url.trim(),
        provider:
          sourceInput.provider?.trim() || extractHostnameSafe(sourceInput.url),
        boardId: sourceInput.boardId,
        taskIds: sourceInput.taskIds ?? [],
        weekNumbers:
          sourceInput.weekNumbers && sourceInput.weekNumbers.length > 0
            ? sourceInput.weekNumbers
            : [prev.currentWeek],
        priority: sourceInput.priority ?? 'P1',
        estimatedReadMinutes: Math.min(
          180,
          Math.max(5, Math.round(sourceInput.estimatedReadMinutes ?? 15)),
        ),
        guidedPointerVi:
          sourceInput.guidedPointerVi?.trim() ||
          'Đọc đối chiếu trực tiếp với bài thực hành hiện tại.',
        skipNoteVi:
          sourceInput.skipNoteVi?.trim() ||
          'Bỏ qua phần quảng cáo hoặc cấu hình ngoài phạm vi tuần học.',
        coreTakeawaysVi:
          sourceInput.coreTakeawaysVi && sourceInput.coreTakeawaysVi.length > 0
            ? sourceInput.coreTakeawaysVi
            : ['Nguồn tài liệu tùy chỉnh do học viên bổ sung.'],
        scrapedMarkdown: sourceInput.scrapedMarkdown ?? '',
        glossary: sourceInput.glossary ?? [],
        scrapedAt: sourceInput.scrapedAt ?? now,
        isCustom: sourceInput.isCustom ?? true,
      });

      const others = prev.customSources.filter(
        (item) => item.id !== validated.id,
      );
      commitSnapshot({
        ...prev,
        updatedAt: now,
        customSources: [validated, ...others],
      });
      return validated;
    },

    setSyncConfig: (patch) => {
      const nextConfig = saveGitHubSyncConfig(patch);
      set({ syncConfig: nextConfig });
    },

    syncWithGitHub: async (mode = 'both') => {
      const { syncConfig } = get();
      set({
        syncStatus: 'syncing',
        syncMessage: 'Đang kết nối GitHub Contents API...',
      });

      try {
        let merged = get().snapshot;
        let currentSha: string | undefined;

        if (mode === 'both' || mode === 'pull') {
          const remote = await pullStateFromGitHub(syncConfig);
          if (remote) {
            currentSha = remote.sha;
            merged = mergeLearningStates(get().snapshot, remote.snapshot);
            await saveLocalSnapshot(merged);
            set({ snapshot: merged });
          }
        }

        if (mode === 'pull') {
          set({
            syncStatus: 'success',
            syncMessage: 'Đã tải và hợp nhất tiến độ từ GitHub thành công.',
          });
          return;
        }

        if (syncConfig.token.trim().length === 0) {
          throw new Error(
            'Đã hợp nhất bản đọc công khai. Hãy nhập Fine-grained PAT để đẩy tiến độ lên GitHub.',
          );
        }

        await pushStateToGitHub(syncConfig, merged, currentSha);
        set({
          syncStatus: 'success',
          syncMessage: 'Đã đồng bộ hai chiều lên GitHub thành công.',
        });
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Đồng bộ GitHub thất bại do lỗi không xác định.';
        set({
          syncStatus: 'error',
          syncMessage: message,
        });
      }
    },

    triggerCloudScrape: async (inputs) => {
      const { syncConfig, snapshot } = get();
      const board = getBoardForWeek(snapshot.currentWeek);
      set({
        syncStatus: 'syncing',
        syncMessage: 'Đang gửi yêu cầu Cloud Scrape tới GitHub Actions...',
      });

      try {
        await dispatchCloudScrapeWorkflow(syncConfig, {
          url: inputs.url,
          title: inputs.title ?? '',
          boardId: inputs.boardId ?? board?.id ?? 'BOARD-01',
          taskId: inputs.taskId ?? 'B1-T01',
          weekNumber: String(inputs.weekNumber ?? snapshot.currentWeek),
          priority: inputs.priority ?? 'P1',
          guidedNote: inputs.guidedNote ?? '',
        });
        set({
          syncStatus: 'success',
          syncMessage:
            'Đã kích hoạt GitHub Actions scrape-source.yml. Tài liệu sạch sẽ tự commit sau ~15 giây.',
        });
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Không thể kích hoạt Cloud Scrape.';
        set({
          syncStatus: 'error',
          syncMessage: message,
        });
        throw error;
      }
    },

    exportSnapshotJson: () => {
      return JSON.stringify(get().snapshot, null, 2);
    },

    importSnapshotJson: (rawJson, mode = 'merge') => {
      let parsedUnknown: unknown;
      try {
        parsedUnknown = JSON.parse(rawJson);
      } catch (error) {
        set({
          syncStatus: 'error',
          syncMessage: 'File JSON không đúng cú pháp.',
        });
        throw error;
      }

      const validatedResult = LearningStateSnapshotSchema.safeParse(parsedUnknown);
      if (!validatedResult.success) {
        set({
          syncStatus: 'error',
          syncMessage: 'Cấu trúc JSON không khớp LearningStateSnapshotSchema.',
        });
        throw validatedResult.error;
      }

      const nextSnapshot =
        mode === 'replace'
          ? validatedResult.data
          : mergeLearningStates(get().snapshot, validatedResult.data);

      set({
        snapshot: nextSnapshot,
        syncStatus: 'success',
        syncMessage: 'Đã nhập và hợp nhất dữ liệu học tập thành công.',
      });
      void saveLocalSnapshot(nextSnapshot);
      return nextSnapshot;
    },
  };
});
