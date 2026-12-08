import { MarkerType, type Edge } from '@xyflow/react';
import type {
  BoardId,
  BoardSpec,
  TaskProgressRecord,
  TaskSpec,
} from '../../schemas/learning.schema';
import type { GateFlowNode } from './GateGraphNode';
import type { BoardGateSummary } from './SkillTreeCompactList';
import type { TaskFlowNode, TaskNodeSourceChip } from './TaskGraphNode';

export type SkillFlowNode = TaskFlowNode | GateFlowNode;

type BuildFlowParams = {
  activeBoards: BoardSpec[];
  tasksByBoard: Record<BoardId, TaskSpec[]>;
  gateSummaryByBoard: Record<BoardId, BoardGateSummary>;
  taskProgress: Record<string, TaskProgressRecord>;
  sourcesByTask: Record<string, TaskNodeSourceChip[]>;
  selectedTaskId: string | null;
  isTaskDeferrable: (task: TaskSpec) => boolean;
  onOpenInspector: (taskId: string) => void;
  onOpenSource: (sourceId: string) => void;
};

export function buildSkillTreeFlow({
  activeBoards,
  tasksByBoard,
  gateSummaryByBoard,
  taskProgress,
  sourcesByTask,
  selectedTaskId,
  isTaskDeferrable,
  onOpenInspector,
  onOpenSource,
}: BuildFlowParams): { nodes: SkillFlowNode[]; edges: Edge[] } {
  const nodes: SkillFlowNode[] = [];
  const edges: Edge[] = [];
  const visibleIds = new Set<string>();

  activeBoards.forEach((board, colIdx) => {
    const colX = colIdx * 376;
    let currentY = 0;
    const boardTasks = tasksByBoard[board.id] ?? [];

    for (const task of boardTasks) {
      visibleIds.add(task.id);
      const rec = taskProgress[task.id];
      const chips = sourcesByTask[task.id] ?? [];
      nodes.push({
        id: task.id,
        type: 'taskNode',
        position: { x: colX, y: currentY },
        data: {
          task,
          masteryLevel: rec?.masteryLevel ?? 0,
          confidence: rec?.confidence ?? 'unstarted',
          sources: chips,
          isSelected: selectedTaskId === task.id,
          isDeferrable: isTaskDeferrable(task),
          onOpenInspector,
          onOpenSource,
        },
      });
      currentY += 176 + chips.length * 42 + 24;
    }

    const gateSummary = gateSummaryByBoard[board.id];
    const gateNodeId = `gate-${board.gateId}`;
    nodes.push({
      id: gateNodeId,
      type: 'gateNode',
      position: { x: colX, y: currentY + 12 },
      data: {
        board,
        masteredCount: gateSummary.mastered,
        totalCount: gateSummary.total,
        gateUnlocked: gateSummary.gateUnlocked,
      },
    });

    const lastTask = boardTasks[boardTasks.length - 1];
    if (lastTask) {
      const lastMastered = (taskProgress[lastTask.id]?.masteryLevel ?? 0) >= 3;
      const gateColor = lastMastered ? 'var(--status-mastered)' : 'var(--accent-primary)';
      edges.push({
        id: `e-${lastTask.id}-${gateNodeId}`,
        source: lastTask.id,
        target: gateNodeId,
        type: 'smoothstep',
        style: { stroke: gateColor, strokeWidth: 1.8 },
        markerEnd: { type: MarkerType.ArrowClosed, color: gateColor, width: 16, height: 16 },
      });
    }
  });

  for (const board of activeBoards) {
    for (const task of tasksByBoard[board.id] ?? []) {
      for (const preId of task.prerequisites) {
        if (!visibleIds.has(preId)) continue;
        const preMastered = (taskProgress[preId]?.masteryLevel ?? 0) >= 3;
        const edgeColor = preMastered ? 'var(--status-mastered)' : 'var(--border-strong)';
        edges.push({
          id: `e-${preId}-${task.id}`,
          source: preId,
          target: task.id,
          type: 'smoothstep',
          style: { stroke: edgeColor, strokeWidth: 1.5 },
          markerEnd: { type: MarkerType.ArrowClosed, color: edgeColor, width: 15, height: 15 },
        });
      }
    }
  }

  return { nodes, edges };
}
