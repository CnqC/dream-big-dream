import { useCallback, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  type NodeTypes,
} from '@xyflow/react';
import { BOARDS, TASKS } from '../../data/curriculum-data';
import type { BoardId, TaskSpec } from '../../schemas/learning.schema';
import {
  getAllSources,
  isTaskDeferrableInMode,
  useLearningStore,
} from '../../stores/useLearningStore';
import { GateGraphNode } from './GateGraphNode';
import { SkillTreeCompactList, type BoardGateSummary } from './SkillTreeCompactList';
import { buildSkillTreeFlow } from './skillTreeLayout';
import {
  SkillTreeToolbar,
  type BoardFilter,
  type StatusFilter,
} from './SkillTreeToolbar';
import { TaskGraphNode, type TaskNodeSourceChip } from './TaskGraphNode';

const NODE_TYPES: NodeTypes = {
  taskNode: TaskGraphNode,
  gateNode: GateGraphNode,
};

function detectDefaultViewMode(): 'graph' | 'list' {
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return 'list';
  }
  return 'graph';
}

export function SkillTreeCanvas() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const selectedTaskId = useLearningStore((s) => s.selectedTaskId);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);

  const [boardFilter, setBoardFilter] = useState<BoardFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<'graph' | 'list'>(detectDefaultViewMode);

  const allSources = useMemo(() => getAllSources(snapshot), [snapshot]);

  const sourcesByTask = useMemo<Record<string, TaskNodeSourceChip[]>>(() => {
    const byId = new Map(allSources.map((src) => [src.id, src]));
    const result: Record<string, TaskNodeSourceChip[]> = {};

    for (const task of TASKS) {
      const seen = new Set<string>();
      const list: TaskNodeSourceChip[] = [];

      const pushChip = (id: string, title: string, provider: string) => {
        if (seen.has(id)) return;
        seen.add(id);
        list.push({
          id,
          title,
          provider,
          readStatus: snapshot.sourceProgress[id]?.status ?? 'unread',
        });
      };

      for (const sid of task.sourceIds) {
        const found = byId.get(sid);
        if (found) pushChip(found.id, found.title, found.provider);
      }
      for (const src of allSources) {
        if (src.taskIds.includes(task.id)) pushChip(src.id, src.title, src.provider);
      }
      result[task.id] = list;
    }
    return result;
  }, [allSources, snapshot.sourceProgress]);

  const isTaskDeferrable = useCallback(
    (task: TaskSpec) => isTaskDeferrableInMode(task.priority, snapshot.weeklyBudgetMode),
    [snapshot.weeklyBudgetMode],
  );

  const handleOpenInspector = useCallback(
    (taskId: string) => openTaskInspector(taskId),
    [openTaskInspector],
  );

  const handleOpenSource = useCallback(
    (sourceId: string) => openSourceReader(sourceId),
    [openSourceReader],
  );

  const activeBoards = useMemo(
    () => (boardFilter === 'ALL' ? BOARDS : BOARDS.filter((b) => b.id === boardFilter)),
    [boardFilter],
  );

  const { tasksByBoard, gateSummaryByBoard, visibleCount, masteredTotal } = useMemo(() => {
    const grouped: Record<BoardId, TaskSpec[]> = {
      'BOARD-01': [],
      'BOARD-02': [],
      'BOARD-03': [],
      'BOARD-04': [],
      'BOARD-05': [],
    };
    const gateMap = {} as Record<BoardId, BoardGateSummary>;
    let shown = 0;
    let totalL3 = 0;

    for (const board of BOARDS) {
      const boardAll = TASKS.filter((t) => t.boardId === board.id);
      const masteredInBoard = boardAll.filter(
        (t) => (snapshot.taskProgress[t.id]?.masteryLevel ?? 0) >= 3,
      ).length;
      const p0AllMastered = boardAll
        .filter((t) => t.priority === 'P0')
        .every((t) => (snapshot.taskProgress[t.id]?.masteryLevel ?? 0) >= 3);

      totalL3 += masteredInBoard;
      gateMap[board.id] = {
        mastered: masteredInBoard,
        total: boardAll.length,
        gateUnlocked:
          boardAll.length > 0 && p0AllMastered && masteredInBoard >= Math.ceil(boardAll.length * 0.75),
      };

      const filtered = boardAll.filter((task) => {
        const rec = snapshot.taskProgress[task.id];
        const level = rec?.masteryLevel ?? 0;
        const conf = rec?.confidence ?? 'unstarted';
        if (statusFilter === 'unstarted') return level === 0;
        if (statusFilter === 'in_progress') {
          return (level > 0 && level < 3) || conf === 'needs_review' || conf === 'stuck';
        }
        if (statusFilter === 'mastered') return level >= 3;
        if (statusFilter === 'p0_only') return task.priority === 'P0';
        return true;
      });

      grouped[board.id] = filtered;
      if (boardFilter === 'ALL' || boardFilter === board.id) shown += filtered.length;
    }

    return { tasksByBoard: grouped, gateSummaryByBoard: gateMap, visibleCount: shown, masteredTotal: totalL3 };
  }, [boardFilter, snapshot.taskProgress, statusFilter]);

  const { nodes, edges } = useMemo(
    () =>
      buildSkillTreeFlow({
        activeBoards,
        tasksByBoard,
        gateSummaryByBoard,
        taskProgress: snapshot.taskProgress,
        sourcesByTask,
        selectedTaskId,
        isTaskDeferrable,
        onOpenInspector: handleOpenInspector,
        onOpenSource: handleOpenSource,
      }),
    [
      activeBoards,
      gateSummaryByBoard,
      handleOpenInspector,
      handleOpenSource,
      isTaskDeferrable,
      selectedTaskId,
      snapshot.taskProgress,
      sourcesByTask,
      tasksByBoard,
    ],
  );

  return (
    <div className="space-y-4">
      <SkillTreeToolbar
        boards={BOARDS}
        boardFilter={boardFilter}
        statusFilter={statusFilter}
        viewMode={viewMode}
        visibleCount={visibleCount}
        masteredTotal={masteredTotal}
        totalTasks={TASKS.length}
        onSelectBoard={setBoardFilter}
        onSelectStatus={setStatusFilter}
        onToggleViewMode={() => setViewMode((m) => (m === 'graph' ? 'list' : 'graph'))}
      />

      {viewMode === 'list' ? (
        <SkillTreeCompactList
          boards={activeBoards}
          tasksByBoard={tasksByBoard}
          gateSummaryByBoard={gateSummaryByBoard}
          taskProgress={snapshot.taskProgress}
          sourcesByTask={sourcesByTask}
          selectedTaskId={selectedTaskId}
          isTaskDeferrable={isTaskDeferrable}
          onOpenInspector={handleOpenInspector}
          onOpenSource={handleOpenSource}
        />
      ) : (
        <div
          className="h-[680px] w-full overflow-hidden rounded-xl border"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
        >
          <ReactFlow
            key={`${boardFilter}-${statusFilter}`}
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            defaultViewport={{ x: 24, y: 20, zoom: 0.84 }}
            minZoom={0.18}
            maxZoom={1.35}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable={true}
            zoomOnDoubleClick={false}
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={22}
              size={1.25}
              color="var(--border-subtle)"
            />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      )}
    </div>
  );
}

export default SkillTreeCanvas;
