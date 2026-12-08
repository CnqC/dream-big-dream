import { useEffect, useMemo } from 'react';
import { Clock, X } from 'lucide-react';
import { BOARDS, TASKS } from '../../data/curriculum-data';
import type { ConfidenceTag } from '../../schemas/learning.schema';
import { getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { TaskInspectorDetails } from './TaskInspectorDetails';
import { TaskQuickCheckIn } from './TaskQuickCheckIn';

export function TaskInspectorDrawer() {
  const selectedTaskId = useLearningStore((s) => s.selectedTaskId);
  const selectedSourceId = useLearningStore((s) => s.selectedSourceId);
  const snapshot = useLearningStore((s) => s.snapshot);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);
  const updateTaskProgress = useLearningStore((s) => s.updateTaskProgress);

  const task = useMemo(
    () => (selectedTaskId ? TASKS.find((t) => t.id === selectedTaskId) ?? null : null),
    [selectedTaskId],
  );

  const board = useMemo(
    () => (task ? BOARDS.find((b) => b.id === task.boardId) ?? null : null),
    [task],
  );

  const attachedSources = useMemo(() => {
    if (!task) return [];
    const allSources = getAllSources(snapshot);
    const byId = new Map(allSources.map((src) => [src.id, src]));
    const seen = new Set<string>();
    const items: Array<{
      source: (typeof allSources)[number];
      readStatus: 'unread' | 'skimmed' | 'digested';
    }> = [];

    for (const sid of task.sourceIds) {
      const found = byId.get(sid);
      if (found && !seen.has(found.id)) {
        seen.add(found.id);
        items.push({
          source: found,
          readStatus: snapshot.sourceProgress[found.id]?.status ?? 'unread',
        });
      }
    }
    for (const src of allSources) {
      if (src.taskIds.includes(task.id) && !seen.has(src.id)) {
        seen.add(src.id);
        items.push({
          source: src,
          readStatus: snapshot.sourceProgress[src.id]?.status ?? 'unread',
        });
      }
    }
    return items;
  }, [snapshot, task]);

  useEffect(() => {
    if (!selectedTaskId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !selectedSourceId) {
        openTaskInspector(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openTaskInspector, selectedSourceId, selectedTaskId]);

  if (!task) return null;

  const progress = snapshot.taskProgress[task.id] ?? {
    taskId: task.id,
    masteryLevel: 0,
    confidence: 'unstarted' as ConfidenceTag,
    daytimeDone: false,
    eveningDone: false,
    twistPassed: false,
    evidenceLinkOrLog: '',
    pitfallNote: '',
    updatedAt: '',
  };

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Đóng ngăn nghiệm thu Task"
        className="fixed inset-0 cursor-default border-0 p-0"
        style={{ backgroundColor: 'var(--bg-overlay)' }}
        onClick={() => openTaskInspector(null)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Nghiệm thu ${task.id}: ${task.title}`}
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-drawer)',
          color: 'var(--fg-primary)',
        }}
      >
        <header
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs font-semibold font-mono-code"
                style={{ color: 'var(--accent-primary)' }}
              >
                {task.id}
              </span>
              <span
                className="rounded-md px-2 py-0.5 text-xs font-semibold font-mono-code"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                {task.priority}
              </span>
              <span className="text-xs font-mono-code" style={{ color: 'var(--fg-secondary)' }}>
                Tuần {String(task.weekNumber).padStart(2, '0')}
              </span>
              {board && (
                <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
                  Board {board.number} ({board.versionTarget})
                </span>
              )}
              <span
                className="inline-flex items-center gap-1 text-xs font-mono-code"
                style={{ color: 'var(--fg-muted)' }}
              >
                <Clock size={16} strokeWidth={1.75} />
                <span>{task.estimatedHours}</span>
              </span>
            </div>
            <h2 className="text-lg font-semibold leading-snug font-display-editorial">
              {task.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openTaskInspector(null)}
            aria-label="Đóng ngăn nghiệm thu Task"
            className="interactive-lift inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-primary)' }}
          >
            <X size={16} strokeWidth={1.75} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <TaskQuickCheckIn
            taskId={task.id}
            progress={progress}
            onUpdate={updateTaskProgress}
          />
          <TaskInspectorDetails
            task={task}
            attachedSources={attachedSources}
            onOpenSource={(sid) => openSourceReader(sid)}
          />
        </div>
      </aside>
    </div>
  );
}

export default TaskInspectorDrawer;
