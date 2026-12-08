/**
 * ui-selectors.ts — LOGIC THUẦN cho màn "Hôm nay". Đích: src/ui/selectors.ts.
 * Không đụng store; chỉ đọc snapshot + data. Có test mẫu ở ui-selectors.test.ts.
 */
import { TASKS, WEEKS } from '../data/curriculum-data';
import { isTaskDeferrableInMode } from '../stores/useLearningStore';
import type {
  LearningStateSnapshot,
  TaskPriority,
  TaskSpec,
} from '../schemas/learning.schema';

export type Shift = 'read' | 'code';
const PRIORITY_ORDER: Record<TaskPriority, number> = { P0: 0, P1: 1, P2: 2, P3: 3 };

/** 18:00 → 04:59 là ca Code; còn lại là ca Đọc. Người dùng có thể đổi tay. */
export function getShift(now: Date = new Date()): Shift {
  const h = now.getHours();
  return h >= 18 || h < 5 ? 'code' : 'read';
}

export function mastery(snapshot: LearningStateSnapshot, taskId: string): number {
  return snapshot.taskProgress[taskId]?.masteryLevel ?? 0;
}

export function isPassed(snapshot: LearningStateSnapshot, taskId: string): boolean {
  return mastery(snapshot, taskId) >= 3;
}

export interface WeekTasks {
  visible: TaskSpec[]; // hiện trong danh sách tuần
  hidden: TaskSpec[]; // bài phụ bị thu gọn do "Sức tuần"
}

export function getWeekTasks(
  snapshot: LearningStateSnapshot,
  weekNumber: number = snapshot.currentWeek,
  tasks: TaskSpec[] = TASKS,
): WeekTasks {
  const week = WEEKS.find((w) => w.weekNumber === weekNumber);
  const ids = new Set(week?.taskIds ?? []);
  const all = tasks
    .filter((t) => ids.has(t.id) || t.weekNumber === weekNumber)
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.id.localeCompare(b.id));
  const mode = snapshot.weeklyBudgetMode;
  return {
    visible: all.filter((t) => !isTaskDeferrableInMode(t.priority, mode)),
    hidden: all.filter((t) => isTaskDeferrableInMode(t.priority, mode)),
  };
}

/** "Việc tiếp theo" = bài hiện (visible) đầu tiên chưa đạt Tự code (bậc 3). null = tuần đã xong. */
export function pickNextTask(snapshot: LearningStateSnapshot): TaskSpec | null {
  const { visible } = getWeekTasks(snapshot);
  return visible.find((t) => !isPassed(snapshot, t.id)) ?? null;
}

export interface WeekProgress {
  passed: number;
  total: number;
}
export function getWeekProgress(snapshot: LearningStateSnapshot): WeekProgress {
  const { visible } = getWeekTasks(snapshot);
  return {
    passed: visible.filter((t) => isPassed(snapshot, t.id)).length,
    total: visible.length,
  };
}

/** Thẻ "Phản biện tuần" chỉ hiện T7/CN hoặc khi tuần đã xong, và khi chưa trả lời đủ. */
export function shouldShowReflection(
  snapshot: LearningStateSnapshot,
  now: Date = new Date(),
): boolean {
  const day = now.getDay();
  const weekend = day === 0 || day === 6;
  const done = pickNextTask(snapshot) === null;
  const answers = snapshot.weekReflections[String(snapshot.currentWeek)]?.answers ?? [];
  const answered = answers.filter((a) => a.trim().length > 0).length >= 3;
  return (weekend || done) && !answered;
}

/** Bài tiên quyết chưa đạt (để hiện 1 chip cảnh báo nhỏ trên hero). */
export function unmetPrerequisites(snapshot: LearningStateSnapshot, task: TaskSpec): string[] {
  return task.prerequisites.filter((id) => !isPassed(snapshot, id));
}
