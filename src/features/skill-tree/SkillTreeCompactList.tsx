import { BookMarked, BookOpen, ShieldCheck } from 'lucide-react';
import type { BoardId, BoardSpec, TaskProgressRecord, TaskSpec } from '../../schemas/learning.schema';
import {
  getConfidenceMeta,
  getPriorityColors,
  getSourceChipColors,
  MASTERY_LABELS,
  type TaskNodeSourceChip,
} from './skillTreeTokens';

export type BoardGateSummary = {
  mastered: number;
  total: number;
  gateUnlocked: boolean;
};

type SkillTreeCompactListProps = {
  boards: BoardSpec[];
  tasksByBoard: Record<BoardId, TaskSpec[]>;
  gateSummaryByBoard: Record<BoardId, BoardGateSummary>;
  taskProgress: Record<string, TaskProgressRecord>;
  sourcesByTask: Record<string, TaskNodeSourceChip[]>;
  selectedTaskId: string | null;
  isTaskDeferrable: (task: TaskSpec) => boolean;
  onOpenInspector: (taskId: string) => void;
  onOpenSource: (sourceId: string) => void;
};

export function SkillTreeCompactList({
  boards,
  tasksByBoard,
  gateSummaryByBoard,
  taskProgress,
  sourcesByTask,
  selectedTaskId,
  isTaskDeferrable,
  onOpenInspector,
  onOpenSource,
}: SkillTreeCompactListProps) {
  return (
    <div className="space-y-4">
      {boards.map((board) => {
        const visibleTasks = tasksByBoard[board.id] ?? [];
        const gate = gateSummaryByBoard[board.id] ?? { mastered: 0, total: 0, gateUnlocked: false };

        return (
          <section
            key={board.id}
            className="overflow-hidden rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <header
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-xs font-semibold font-mono-code"
                    style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
                  >
                    Board {board.number} ({board.versionTarget})
                  </span>
                  <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
                    {board.weekRange}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-semibold font-display-editorial" style={{ color: 'var(--fg-primary)' }}>
                  {board.title}
                </h3>
              </div>

              <span
                className="rounded-md px-2.5 py-1 text-xs font-semibold font-mono-code"
                style={{
                  backgroundColor: gate.gateUnlocked ? 'var(--status-mastered-soft)' : 'var(--bg-subtle)',
                  color: gate.gateUnlocked ? 'var(--status-mastered)' : 'var(--fg-secondary)',
                }}
              >
                {gate.mastered}/{gate.total} đạt L3+
              </span>
            </header>

            {visibleTasks.length === 0 ? (
              <p className="px-4 py-5 text-sm" style={{ color: 'var(--fg-muted)' }}>
                Không có task nào trong Board này khớp bộ lọc hiện tại.
              </p>
            ) : (
              <div>
                {visibleTasks.map((task) => {
                  const record = taskProgress[task.id];
                  const mastery = record?.masteryLevel ?? 0;
                  const confMeta = getConfidenceMeta(record?.confidence ?? 'unstarted');
                  const ConfIcon = confMeta.Icon;
                  const priColors = getPriorityColors(task.priority);
                  const chips = sourcesByTask[task.id] ?? [];
                  const deferrable = isTaskDeferrable(task);
                  const masteryBg =
                    mastery >= 3 ? 'var(--status-mastered-soft)' : mastery > 0 ? 'var(--status-active-soft)' : 'var(--bg-subtle)';
                  const masteryFg =
                    mastery >= 3 ? 'var(--status-mastered)' : mastery > 0 ? 'var(--status-active)' : 'var(--fg-muted)';

                  return (
                    <div
                      key={task.id}
                      className="border-b"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: selectedTaskId === task.id ? 'var(--bg-elevated)' : 'transparent',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenInspector(task.id)}
                        aria-label={`Mở nghiệm thu ${task.id}: ${task.title}`}
                        className="interactive-lift block min-h-10 w-full px-4 py-3 text-left"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold font-mono-code" style={{ color: 'var(--fg-primary)' }}>
                              {task.id}
                            </span>
                            <span
                              className="rounded-md px-1.5 py-0.5 text-xs font-semibold font-mono-code"
                              style={{ backgroundColor: priColors.bg, color: priColors.fg }}
                            >
                              {task.priority}
                            </span>
                            <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
                              Tuần {String(task.weekNumber).padStart(2, '0')}
                            </span>
                            {deferrable && (
                              <span
                                className="rounded-md px-1.5 py-0.5 text-xs"
                                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
                              >
                                Linh hoạt
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className="rounded-md px-2 py-0.5 text-xs font-medium"
                              style={{ backgroundColor: masteryBg, color: masteryFg }}
                            >
                              {MASTERY_LABELS[mastery] ?? 'Chưa học'}
                            </span>
                            <span
                              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium"
                              style={{ backgroundColor: confMeta.bg, color: confMeta.fg }}
                            >
                              <ConfIcon size={16} strokeWidth={1.75} />
                              <span>{confMeta.label}</span>
                            </span>
                          </div>
                        </div>

                        <p className="mt-1.5 text-sm font-semibold leading-snug font-display-editorial" style={{ color: 'var(--fg-primary)' }}>
                          {task.title}
                        </p>
                      </button>

                      {chips.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 px-4 pb-3">
                          {chips.map((src) => {
                            const chipColors = getSourceChipColors(src.readStatus);
                            const SourceIcon = src.readStatus === 'digested' ? BookMarked : BookOpen;
                            return (
                              <button
                                key={src.id}
                                type="button"
                                onClick={() => onOpenSource(src.id)}
                                aria-label={`Đọc nguồn đã cào: ${src.title}`}
                                className="interactive-lift inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium"
                                style={{ backgroundColor: chipColors.bg, color: chipColors.fg }}
                              >
                                <span className="shrink-0">
                                  <SourceIcon size={16} strokeWidth={1.75} />
                                </span>
                                <span className="truncate">
                                  {src.provider}: {src.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <footer
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
              style={{ backgroundColor: gate.gateUnlocked ? 'var(--status-mastered-soft)' : 'var(--bg-subtle)' }}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span style={{ color: gate.gateUnlocked ? 'var(--status-mastered)' : 'var(--accent-primary)' }}>
                  <ShieldCheck size={16} strokeWidth={1.75} />
                </span>
                <span className="font-mono-code" style={{ color: 'var(--fg-primary)' }}>
                  Cổng {board.gateId}:
                </span>
                <span style={{ color: 'var(--fg-primary)' }}>{board.gateTitle}</span>
              </div>
              <span className="text-xs" style={{ color: 'var(--fg-secondary)' }}>
                {board.deliverable}
              </span>
            </footer>
          </section>
        );
      })}
    </div>
  );
}
