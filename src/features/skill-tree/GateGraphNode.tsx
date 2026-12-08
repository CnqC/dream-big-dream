import { memo } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import { Lock, Unlock } from 'lucide-react';
import type { BoardSpec } from '../../schemas/learning.schema';

export type GateNodeData = {
  board: BoardSpec;
  done: boolean;
  onOpenGate: (board: BoardSpec) => void;
};

export type GateFlowNode = Node<GateNodeData, 'gateNode'>;

function GateGraphNodeComponent({ data }: NodeProps<GateFlowNode>) {
  const { board, done, onOpenGate } = data;

  return (
    <div
      style={{
        width: 180,
        display: 'flex',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{
          width: 6,
          height: 6,
          backgroundColor: done ? 'var(--ok)' : 'var(--line-strong)',
          border: '1.5px solid var(--sunken)',
        }}
      />

      <button
        type="button"
        onClick={() => onOpenGate(board)}
        aria-label={`Xem tiêu chí Cổng ${board.number}`}
        className="nodrag nopan"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: done ? 'var(--ok)' : 'var(--fg)',
          color: done ? 'var(--on-accent)' : 'var(--bg)',
          borderRadius: 'var(--r-md)',
          padding: '8px 14px',
          fontSize: 'var(--t-xs)',
          fontWeight: 600,
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
        }}
      >
        {done ? (
          <Unlock size={14} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>Cổng {board.number}</span>
      </button>
    </div>
  );
}

export const GateGraphNode = memo(GateGraphNodeComponent);
