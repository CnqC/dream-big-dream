import { useCallback, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  type NodeTypes,
} from '@xyflow/react';
import { BOARDS, TASKS } from '../../data/curriculum-data';
import type { BoardId, BoardSpec, TaskSpec } from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';
import { STAGE } from '../../ui/labels';
import { Sheet } from '../../ui/primitives';
import { pickNextTask } from '../../ui/selectors';
import { GateGraphNode } from './GateGraphNode';
import { buildSkillTreeFlow } from './skillTreeLayout';
import { SkillTreeToolbar, type StageFilter } from './SkillTreeToolbar';
import { TaskGraphNode } from './TaskGraphNode';

const NODE_TYPES: NodeTypes = {
  taskNode: TaskGraphNode,
  gateNode: GateGraphNode,
};

export function SkillTreeCanvas() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);

  const [selectedStage, setSelectedStage] = useState<StageFilter>('ALL');
  const [activeGateBoard, setActiveGateBoard] = useState<BoardSpec | null>(null);

  const handleOpenInspector = useCallback(
    (taskId: string) => openTaskInspector(taskId),
    [openTaskInspector],
  );

  const handleOpenGate = useCallback((board: BoardSpec) => {
    setActiveGateBoard(board);
  }, []);

  const activeBoards = useMemo(
    () =>
      selectedStage === 'ALL'
        ? BOARDS
        : BOARDS.filter((b) => b.id === selectedStage),
    [selectedStage],
  );

  const tasksByBoardId = useMemo(() => {
    const grouped = new Map<BoardId, TaskSpec[]>(
      BOARDS.map((b) => [b.id, [] as TaskSpec[]]),
    );
    for (const task of TASKS) {
      grouped.get(task.boardId)?.push(task);
    }
    return grouped;
  }, []);

  const nextTaskId = useMemo(
    () => pickNextTask(snapshot)?.id ?? null,
    [snapshot],
  );

  const { nodes, edges } = useMemo(
    () =>
      buildSkillTreeFlow({
        activeBoards,
        tasksByBoardId,
        taskProgress: snapshot.taskProgress,
        nextTaskId,
        onOpenInspector: handleOpenInspector,
        onOpenGate: handleOpenGate,
      }),
    [
      activeBoards,
      handleOpenGate,
      handleOpenInspector,
      nextTaskId,
      snapshot.taskProgress,
      tasksByBoardId,
    ],
  );

  return (
    <div className="gap3">
      <SkillTreeToolbar
        boards={BOARDS}
        selectedStage={selectedStage}
        onSelectStage={setSelectedStage}
      />

      <div
        style={{
          height: 520,
          width: '100%',
          overflow: 'hidden',
          background: 'var(--sunken)',
          borderRadius: 'var(--r-lg)',
          border: '1px solid var(--line)',
        }}
      >
        <ReactFlow
          key={selectedStage}
          nodes={nodes}
          edges={edges}
          nodeTypes={NODE_TYPES}
          fitView
          fitViewOptions={{ padding: 0.08, maxZoom: 1 }}
          minZoom={0.2}
          maxZoom={1.4}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={true}
          zoomOnDoubleClick={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="var(--line-strong)"
          />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      <Sheet
        open={activeGateBoard !== null}
        onClose={() => setActiveGateBoard(null)}
        variant="modal"
        ariaLabel={
          activeGateBoard
            ? `Tiêu chí Cổng ${activeGateBoard.number}`
            : 'Tiêu chí cổng'
        }
        title={
          activeGateBoard
            ? `Cổng ${activeGateBoard.number} · ${STAGE[activeGateBoard.id].name}`
            : ''
        }
      >
        {activeGateBoard && (
          <ol
            className="gap3"
            style={{
              margin: 0,
              paddingLeft: '1.25em',
              color: 'var(--fg-2)',
              fontSize: 'var(--t-sm)',
            }}
          >
            {activeGateBoard.gateCriteria.map((criterion, idx) => (
              <li key={`${activeGateBoard.gateId}-${idx}`}>{criterion}</li>
            ))}
          </ol>
        )}
      </Sheet>
    </div>
  );
}

export default SkillTreeCanvas;
