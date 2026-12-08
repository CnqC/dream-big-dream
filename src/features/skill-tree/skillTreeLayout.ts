import { MarkerType, type Edge } from '@xyflow/react';
import type {
  BoardId,
  BoardSpec,
  TaskProgressRecord,
  TaskSpec,
} from '../../schemas/learning.schema';
import type { GateFlowNode } from './GateGraphNode';
import type { TaskFlowNode } from './TaskGraphNode';

export type SkillFlowNode = TaskFlowNode | GateFlowNode;

export const COL_STRIDE = 224;
export const ROW_STRIDE = 104;

export interface BuildFlowParams {
  activeBoards: BoardSpec[];
  tasksByBoardId: Map<BoardId, TaskSpec[]>;
  taskProgress: Record<string, TaskProgressRecord>;
  nextTaskId: string | null;
  onOpenInspector: (taskId: string) => void;
  onOpenGate: (board: BoardSpec) => void;
}

export function buildSkillTreeFlow({
  activeBoards,
  tasksByBoardId,
  taskProgress,
  nextTaskId,
  onOpenInspector,
  onOpenGate,
}: BuildFlowParams): { nodes: SkillFlowNode[]; edges: Edge[] } {
  const nodes: SkillFlowNode[] = [];
  const edges: Edge[] = [];
  const visibleIds = new Set<string>();
  const orderedByBoard = new Map<BoardId, TaskSpec[]>();

  activeBoards.forEach((board, colIdx) => {
    const colX = colIdx * COL_STRIDE;
    const boardTasks = [...(tasksByBoardId.get(board.id) ?? [])].sort(
      (a, b) => a.weekNumber - b.weekNumber || a.id.localeCompare(b.id),
    );
    orderedByBoard.set(board.id, boardTasks);

    boardTasks.forEach((task, rowIdx) => {
      visibleIds.add(task.id);
      const masteryLevel = taskProgress[task.id]?.masteryLevel ?? 0;

      nodes.push({
        id: task.id,
        type: 'taskNode',
        position: { x: colX, y: rowIdx * ROW_STRIDE },
        data: {
          task,
          masteryLevel,
          isNextTask: nextTaskId === task.id,
          onOpenInspector,
        },
      });
    });

    const done =
      boardTasks.length > 0 &&
      boardTasks.every((t) => (taskProgress[t.id]?.masteryLevel ?? 0) >= 3);
    const gateNodeId = `gate-${board.number}`;

    nodes.push({
      id: gateNodeId,
      type: 'gateNode',
      position: { x: colX, y: boardTasks.length * ROW_STRIDE },
      data: {
        board,
        done,
        onOpenGate,
      },
    });

    const lastTask = boardTasks[boardTasks.length - 1];
    if (lastTask) {
      const lastMastered = (taskProgress[lastTask.id]?.masteryLevel ?? 0) >= 3;
      const edgeColor = lastMastered ? 'var(--ok)' : 'var(--line-strong)';
      edges.push({
        id: `e-${lastTask.id}-${gateNodeId}`,
        source: lastTask.id,
        target: gateNodeId,
        type: 'smoothstep',
        style: { stroke: edgeColor, strokeWidth: 1.5 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: edgeColor,
          width: 14,
          height: 14,
        },
      });
    }
  });

  for (const board of activeBoards) {
    for (const task of orderedByBoard.get(board.id) ?? []) {
      for (const preId of task.prerequisites) {
        if (!visibleIds.has(preId)) continue;
        const preMastered = (taskProgress[preId]?.masteryLevel ?? 0) >= 3;
        const edgeColor = preMastered ? 'var(--ok)' : 'var(--line-strong)';
        edges.push({
          id: `e-${preId}-${task.id}`,
          source: preId,
          target: task.id,
          type: 'smoothstep',
          style: { stroke: edgeColor, strokeWidth: 1.5 },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: edgeColor,
            width: 14,
            height: 14,
          },
        });
      }
    }
  }

  return { nodes, edges };
}
