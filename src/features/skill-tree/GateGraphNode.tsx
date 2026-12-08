import { memo } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import { CheckCircle2, Circle, ShieldCheck } from 'lucide-react';
import type { BoardSpec } from '../../schemas/learning.schema';

export type GateNodeData = {
  board: BoardSpec;
  masteredCount: number;
  totalCount: number;
  gateUnlocked: boolean;
};

export type GateFlowNode = Node<GateNodeData, 'gateNode'>;

function GateGraphNodeComponent({ data }: NodeProps<GateFlowNode>) {
  const { board, masteredCount, totalCount, gateUnlocked } = data;
  const previewCriteria = board.gateCriteria.slice(0, 2);

  return (
    <div
      className="w-[308px] rounded-xl border p-4"
      style={{
        backgroundColor: gateUnlocked ? 'var(--status-mastered-soft)' : 'var(--bg-elevated)',
        borderColor: gateUnlocked ? 'var(--status-mastered)' : 'var(--border-strong)',
        boxShadow: 'var(--shadow-soft)',
        color: 'var(--fg-primary)',
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{
          width: 10,
          height: 10,
          backgroundColor: gateUnlocked ? 'var(--status-mastered)' : 'var(--border-strong)',
          borderColor: 'var(--bg-surface)',
        }}
      />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold font-mono-code"
            style={{
              backgroundColor: gateUnlocked ? 'var(--bg-surface)' : 'var(--accent-primary-soft)',
              color: gateUnlocked ? 'var(--status-mastered)' : 'var(--accent-primary)',
            }}
          >
            <ShieldCheck size={16} strokeWidth={1.75} />
            <span>Cổng {board.gateId}</span>
          </span>
          <span
            className="rounded-md px-2 py-1 text-xs font-mono-code"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--fg-secondary)',
            }}
          >
            {board.versionTarget}
          </span>
        </div>

        <span
          className="text-xs font-semibold font-mono-code"
          style={{
            color: gateUnlocked ? 'var(--status-mastered)' : 'var(--fg-muted)',
          }}
        >
          {masteredCount}/{totalCount} L3+
        </span>
      </div>

      <h3
        className="mt-2.5 text-base font-semibold leading-snug font-display-editorial"
        style={{ color: 'var(--fg-primary)' }}
      >
        {board.gateTitle}
      </h3>

      <p
        className="mt-1 text-xs leading-relaxed line-clamp-2"
        style={{ color: 'var(--fg-secondary)' }}
      >
        {board.deliverable}
      </p>

      {previewCriteria.length > 0 && (
        <ul
          className="mt-3 space-y-1.5 border-t pt-2.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {previewCriteria.map((criterion, idx) => (
            <li
              key={`${board.gateId}-crit-${idx}`}
              className="flex items-start gap-2 text-xs leading-snug"
              style={{ color: 'var(--fg-secondary)' }}
            >
              <span
                className="mt-0.5 shrink-0"
                style={{
                  color: gateUnlocked ? 'var(--status-mastered)' : 'var(--fg-muted)',
                }}
              >
                {gateUnlocked ? (
                  <CheckCircle2 size={16} strokeWidth={1.75} />
                ) : (
                  <Circle size={16} strokeWidth={1.75} />
                )}
              </span>
              <span className="line-clamp-2">{criterion}</span>
            </li>
          ))}
        </ul>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          width: 10,
          height: 10,
          backgroundColor: gateUnlocked ? 'var(--status-mastered)' : 'var(--border-strong)',
          borderColor: 'var(--bg-surface)',
        }}
      />
    </div>
  );
}

export const GateGraphNode = memo(GateGraphNodeComponent);
