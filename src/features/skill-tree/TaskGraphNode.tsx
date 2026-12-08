import { memo } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import type { MasteryLevel, TaskSpec } from '../../schemas/learning.schema';
import { MASTERY, shortTitle } from '../../ui/labels';
import { MasteryBar } from '../../ui/primitives';

export type TaskNodeData = {
  task: TaskSpec;
  masteryLevel: MasteryLevel;
  isNextTask: boolean;
  onOpenInspector: (taskId: string) => void;
};

export type TaskFlowNode = Node<TaskNodeData, 'taskNode'>;

function TaskGraphNodeComponent({ data }: NodeProps<TaskFlowNode>) {
  const { task, masteryLevel, isNextTask, onOpenInspector } = data;
  const isMastered = masteryLevel >= 3;
  const title = shortTitle(task.id, task.title);

  const borderColor = isNextTask
    ? 'var(--accent)'
    : isMastered
      ? 'var(--ok)'
      : 'var(--line)';

  const handleStyle = {
    width: 6,
    height: 6,
    backgroundColor: isMastered ? 'var(--ok)' : 'var(--line-strong)',
    border: '1.5px solid var(--surface)',
  };

  return (
    <div style={{ width: 180, position: 'relative' }}>
      <Handle type="target" position={Position.Top} style={handleStyle} />

      <button
        type="button"
        onClick={() => onOpenInspector(task.id)}
        aria-label={`${title} — ${MASTERY[masteryLevel].short}`}
        className="nodrag nopan"
        style={{
          width: 180,
          display: 'block',
          textAlign: 'left',
          background: 'var(--surface)',
          border: `1px solid ${borderColor}`,
          boxShadow: isNextTask ? '0 0 0 3px var(--accent-soft)' : 'none',
          borderRadius: 'var(--r-md)',
          padding: '12px 16px',
        }}
      >
        <span
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            fontSize: 'var(--t-xs)',
            fontWeight: 500,
            lineHeight: 1.4,
            color: 'var(--fg)',
            marginBottom: 'var(--s-2)',
          }}
        >
          {title}
        </span>
        <MasteryBar level={masteryLevel} mini />
      </button>

      <Handle type="source" position={Position.Bottom} style={handleStyle} />
    </div>
  );
}

export const TaskGraphNode = memo(TaskGraphNodeComponent);
