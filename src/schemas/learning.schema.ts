import { z } from 'zod';

export const BoardIdSchema = z.enum(['BOARD-01', 'BOARD-02', 'BOARD-03', 'BOARD-04', 'BOARD-05']);
export type BoardId = z.infer<typeof BoardIdSchema>;

export const PrioritySchema = z.enum(['P0', 'P1', 'P2', 'P3']);
export type TaskPriority = z.infer<typeof PrioritySchema>;

export const MasteryLevelSchema = z.number().int().min(0).max(4);
export type MasteryLevel = z.infer<typeof MasteryLevelSchema>;

export const ConfidenceTagSchema = z.enum(['unstarted', 'solid', 'needs_review', 'stuck']);
export type ConfidenceTag = z.infer<typeof ConfidenceTagSchema>;

export const WeeklyBudgetModeSchema = z.enum(['busy_8_10', 'standard_10_12', 'optimal_15_18']);
export type WeeklyBudgetMode = z.infer<typeof WeeklyBudgetModeSchema>;

export const SourceReadStatusSchema = z.enum(['unread', 'skimmed', 'digested']);
export type SourceReadStatus = z.infer<typeof SourceReadStatusSchema>;

// 1. Static Curriculum Entities
export const BoardSpecSchema = z.object({
  id: BoardIdSchema,
  number: z.number().int().min(1).max(5),
  title: z.string(),
  subtitle: z.string(),
  versionTarget: z.string(),
  weekRange: z.string(),
  startWeek: z.number().int(),
  endWeek: z.number().int(),
  aiRule: z.string(),
  gateId: z.string(),
  gateTitle: z.string(),
  gateCriteria: z.array(z.string()),
  objective: z.string(),
  deliverable: z.string(),
  docPath: z.string(),
});
export type BoardSpec = z.infer<typeof BoardSpecSchema>;

export const TaskSpecSchema = z.object({
  id: z.string(), // e.g. B1-T01
  boardId: BoardIdSchema,
  weekNumber: z.number().int().min(1).max(24),
  title: z.string(),
  priority: PrioritySchema,
  estimatedHours: z.string(),
  daytimeSlice: z.string(),
  eveningSlice: z.string(),
  learningObjective: z.string(),
  prerequisites: z.array(z.string()), // Task IDs
  instructions: z.array(z.string()),
  practicalExercise: z.string(),
  twistChallenge: z.string(),
  expectedOutput: z.string(),
  acceptanceCriteria: z.array(z.string()),
  sourceIds: z.array(z.string()),
  competencyIds: z.array(z.string()),
});
export type TaskSpec = z.infer<typeof TaskSpecSchema>;

export const WeekSpecSchema = z.object({
  weekNumber: z.number().int().min(1).max(24),
  boardId: BoardIdSchema,
  versionTarget: z.string(),
  title: z.string(),
  objective: z.string(),
  daytimeTasks: z.array(z.string()),
  eveningTasks: z.array(z.string()),
  projectTasks: z.array(
    z.object({
      priority: PrioritySchema,
      text: z.string(),
    }),
  ),
  deliverables: z.array(z.string()),
  acceptanceCriteria: z.array(z.string()),
  hoursBreakdown: z.string(),
  busyWeekFallback: z.string(),
  reviewQuestions: z.array(z.string()),
  taskIds: z.array(z.string()),
});
export type WeekSpec = z.infer<typeof WeekSpecSchema>;

export const GlossaryPairSchema = z.object({
  term: z.string(),
  meaningVi: z.string(),
});

export const CuratedSourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.string().url(),
  provider: z.string(),
  boardId: BoardIdSchema,
  taskIds: z.array(z.string()),
  weekNumbers: z.array(z.number().int()),
  priority: PrioritySchema,
  estimatedReadMinutes: z.number().int().min(5).max(180),
  guidedPointerVi: z.string(),
  skipNoteVi: z.string(),
  coreTakeawaysVi: z.array(z.string()),
  scrapedMarkdown: z.string(),
  glossary: z.array(GlossaryPairSchema),
  scrapedAt: z.string(),
  isCustom: z.boolean().default(false),
});
export type CuratedSource = z.infer<typeof CuratedSourceSchema>;

export const CompetencySpecSchema = z.object({
  id: z.string(),
  name: z.string(),
  baselineLevel: z.number().min(0).max(4),
  targetLevel: z.number().min(0).max(4),
  evidenceRequired: z.string(),
  assessmentMethod: z.string(),
  completionCriteria: z.string(),
  linkedBoardIds: z.array(BoardIdSchema),
});
export type CompetencySpec = z.infer<typeof CompetencySpecSchema>;

// 2. Mutable User Learning State (Persisted in Dexie & Synced to GitHub)
export const TaskProgressRecordSchema = z.object({
  taskId: z.string(),
  masteryLevel: MasteryLevelSchema, // 0: Chưa học, 1: Đọc hiểu, 2: Cần gợi ý, 3: Tự gõ tay 100%, 4: Vượt Twist & Giải thích
  confidence: ConfidenceTagSchema,
  daytimeDone: z.boolean(),
  eveningDone: z.boolean(),
  twistPassed: z.boolean(),
  evidenceLinkOrLog: z.string(),
  pitfallNote: z.string(),
  updatedAt: z.string(),
});
export type TaskProgressRecord = z.infer<typeof TaskProgressRecordSchema>;

export const SourceProgressRecordSchema = z.object({
  sourceId: z.string(),
  status: SourceReadStatusSchema,
  personalNote: z.string(),
  updatedAt: z.string(),
});
export type SourceProgressRecord = z.infer<typeof SourceProgressRecordSchema>;

export const WeekReflectionRecordSchema = z.object({
  weekNumber: z.number().int().min(1).max(24),
  answers: z.array(z.string()),
  weeklyRetroNote: z.string(),
  updatedAt: z.string(),
});
export type WeekReflectionRecord = z.infer<typeof WeekReflectionRecordSchema>;

export const ParkedIdeaSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(['tech_tool', 'feature_idea']),
  unlockGate: z.string(),
  note: z.string(),
  createdAt: z.string(),
});
export type ParkedIdea = z.infer<typeof ParkedIdeaSchema>;

export const LearningStateSnapshotSchema = z.object({
  schemaVersion: z.literal(1),
  updatedAt: z.string(),
  currentWeek: z.number().int().min(1).max(24),
  weeklyBudgetMode: WeeklyBudgetModeSchema,
  resumeBreadcrumb: z.string(),
  activeBlockerNote: z.string(),
  taskProgress: z.record(z.string(), TaskProgressRecordSchema),
  sourceProgress: z.record(z.string(), SourceProgressRecordSchema),
  weekReflections: z.record(z.string(), WeekReflectionRecordSchema),
  competencyOverrides: z.record(z.string(), z.number().min(0).max(4)),
  readinessChecks: z.record(z.string(), z.boolean()),
  parkedIdeas: z.array(ParkedIdeaSchema),
  customSources: z.array(CuratedSourceSchema),
});
export type LearningStateSnapshot = z.infer<typeof LearningStateSnapshotSchema>;

export const GitHubSyncConfigSchema = z.object({
  owner: z.string().min(1),
  repo: z.string().min(1),
  branch: z.string().min(1),
  token: z.string(),
  autoSync: z.boolean(),
});
export type GitHubSyncConfig = z.infer<typeof GitHubSyncConfigSchema>;
