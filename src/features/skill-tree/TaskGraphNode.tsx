import { memo } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import { BookMarked, BookOpen } from 'lucide-react';
import type {
  ConfidenceTag,
  MasteryLevel,
  TaskSpec,
} from '../../schemas/learning.schema';
import {
  getConfidenceMeta,
  getPriorityColors,
  getSourceChipColors,
  MASTERY_LABELS,
  type TaskNodeSourceChip,
} from './skillTreeTokens';

export type { TaskNodeSourceChip } from './skillTreeTokens';

export type TaskNodeData = {
  task: TaskSpec;
  masteryLevel: MasteryLevel;
  confidence: ConfidenceTag;
  sources: TaskNodeSourceChip[];
  isSelected: boolean;
  isDeferrable: boolean;
  onOpenInspector: (taskId: string) => void;
  onOpenSource: (sourceId: string) => void;
};

export type TaskFlowNode = Node<TaskNodeData, 'taskNode'>;

function TaskGraphNodeComponent({ data }: NodeProps<TaskFlowNode>) {
  const {
    task,
    masteryLevel,
    confidence,
    sources,
    isSelected,
    isDeferrable,
    onOpenInspector,
    onOpenSource,
  } = data;

  const priorityColors = getPriorityColors(task.priority);
  const confidenceMeta = getConfidenceMeta(confidence);
  const ConfidenceIcon = confidenceMeta.Icon;
  const isMastered = masteryLevel >= 3;

  const borderColor = isSelected
    ? 'var(--accent-primary)'
    : isMastered
      ? 'var(--status-mastered)'
      : confidence === 'stuck'
        ? 'var(--status-blocked)'
        : 'var(--border-subtle)';

  return (
    <div
      className="w-[308px] rounded-xl border"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor,
        boxShadow: 'var(--shadow-soft)',
        opacity: isDeferrable && masteryLevel === 0 ? 0.78 : 1,
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{
          width: 9,
          height: 9,
          backgroundColor: isMastered ? 'var(--status-mastered)' : 'var(--border-strong)',
          borderColor: 'var(--bg-surface)',
        }}
      />

      <button
        type="button"
        onClick={() => onOpenInspector(task.id)}
        aria-label={`Mở chi tiết và nghiệm thu ${task.id}: ${task.title}`}
        className="nodrag nopan interactive-lift block min-h-10 w-full p-3.5 text-left"
      >
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold font-mono-code" style={{ color: 'var(--fg-primary)' }}>
              {task.id}
            </span>
            <span
              className="rounded-md px-1.5 py-0.5 text-xs font-semibold font-mono-code"
              style={{ backgroundColor: priorityColors.bg, color: priorityColors.fg }}
            >
              {task.priority}
            </span>
            {isDeferrable && (
              <span
                className="rounded-md px-1.5 py-0.5 text-xs"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
              >
                Linh hoạt
              </span>
            )}
          </div>
          <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
            Tuần {String(task.weekNumber).padStart(2, '0')}
          </span>
        </div>

        <h4
          className="mt-2 line-clamp-2 text-sm font-semibold leading-snug font-display-editorial"
          style={{ color: 'var(--fg-primary)' }}
        >
          {task.title}
        </h4>

        <div className="mt-3 flex items-center gap-1" aria-hidden="true">
          {[1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className="h-1.5 flex-1 rounded-full"
              style={{
                backgroundColor:
                  masteryLevel >= step
                    ? isMastered
                      ? 'var(--status-mastered)'
                      : 'var(--status-active)'
                    : 'var(--bg-subtle)',
              }}
            />
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5">
          <span
            className="rounded-md px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: isMastered
                ? 'var(--status-mastered-soft)'
                : masteryLevel > 0
                  ? 'var(--status-active-soft)'
                  : 'var(--bg-subtle)',
              color: isMastered
                ? 'var(--status-mastered)'
                : masteryLevel > 0
                  ? 'var(--status-active)'
                  : 'var(--fg-muted)',
            }}
          >
            {MASTERY_LABELS[masteryLevel] ?? 'Chưa học'}
          </span>

          <span
            className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium"
            style={{ backgroundColor: confidenceMeta.bg, color: confidenceMeta.fg }}
          >
            <ConfidenceIcon size={16} strokeWidth={1.75} />
            <span>{confidenceMeta.label}</span>
          </span>
        </div>
      </button>

      {sources.length > 0 && (
        <div
          className="flex flex-col gap-1.5 border-t px-3.5 py-2.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {sources.map((src) => {
            const chipColors = getSourceChipColors(src.readStatus);
            return (
              <button
                key={src.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenSource(src.id);
                }}
                aria-label={`Đọc nguồn đã cào: ${src.title}`}
                className="nodrag nopan interactive-lift flex min-h-9 w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium"
                style={{ backgroundColor: chipColors.bg, color: chipColors.fg }}
              >
                <span className="shrink-0">
                  {src.readStatus === 'digested' ? (
                    <BookMarked size={16} strokeWidth={1.75} />
                  ) : (
                    <BookOpen size={16} strokeWidth={1.75} />
                  )}
                </span>
                <span className="truncate">
                  {src.provider}: {src.title}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          width: 9,
          height: 9,
          backgroundColor: isMastered ? 'var(--status-mastered)' : 'var(--border-strong)',
          borderColor: 'var(--bg-surface)',
        }}
      />
    </div>
  );
}

export const TaskGraphNode = memo(TaskGraphNodeComponent);
