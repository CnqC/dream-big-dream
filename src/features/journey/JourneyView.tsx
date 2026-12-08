import { lazy, Suspense, useMemo, useState } from 'react';
import { BOARDS, TASKS } from '../../data/curriculum-data';
import { getBoardForWeek, useLearningStore } from '../../stores/useLearningStore';
import { NAV } from '../../ui/labels';
import { ProgressBar, Segmented, type SegmentedOption } from '../../ui/primitives';
import { isPassed } from '../../ui/selectors';
import { StageAccordion } from './StageAccordion';

type JourneyMode = 'list' | 'graph';

const VIEW_OPTIONS: ReadonlyArray<SegmentedOption<JourneyMode>> = [
  { value: 'list', label: 'Danh sách' },
  { value: 'graph', label: 'Sơ đồ' },
];

const LazySkillTreeCanvas = lazy(() => import('../skill-tree/SkillTreeCanvas'));

export function JourneyView() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);
  const [view, setView] = useState<JourneyMode>('list');

  const currentBoardId = getBoardForWeek(snapshot.currentWeek)?.id;

  const { passedTotal, gatesUnlocked, tasksByBoardId } = useMemo(() => {
    const grouped = new Map(BOARDS.map((b) => [b.id, [] as typeof TASKS]));
    let passed = 0;

    for (const task of TASKS) {
      if (isPassed(snapshot, task.id)) {
        passed += 1;
      }
      const list = grouped.get(task.boardId);
      if (list) {
        list.push(task);
      }
    }

    let unlocked = 0;
    for (const board of BOARDS) {
      const boardTasks = grouped.get(board.id) ?? [];
      if (boardTasks.length > 0 && boardTasks.every((t) => isPassed(snapshot, t.id))) {
        unlocked += 1;
      }
    }

    return {
      passedTotal: passed,
      gatesUnlocked: unlocked,
      tasksByBoardId: grouped,
    };
  }, [snapshot]);

  return (
    <main className="page wide stack">
      <div className="weekhead">
        <h1 className="h-lg">{NAV.journey}</h1>
        <Segmented
          ariaLabel="Kiểu xem lộ trình"
          value={view}
          onChange={setView}
          options={VIEW_OPTIONS}
        />
      </div>

      <div className="overall">
        <ProgressBar
          value={passedTotal}
          max={TASKS.length}
          ariaLabel="Tiến độ toàn lộ trình"
        />
        <span className="mono muted" style={{ fontSize: 'var(--t-xs)' }}>
          {passedTotal}/{TASKS.length} bài · {gatesUnlocked}/5 cổng
        </span>
      </div>

      {view === 'list' ? (
        <section aria-label="Danh sách 5 chặng">
          {BOARDS.map((board) => {
            const isCurrent = board.id === currentBoardId;
            return (
              <StageAccordion
                key={board.id}
                board={board}
                tasks={tasksByBoardId.get(board.id) ?? []}
                snapshot={snapshot}
                isCurrent={isCurrent}
                defaultOpen={isCurrent}
                onOpenTask={openTaskInspector}
              />
            );
          })}
        </section>
      ) : (
        <Suspense fallback={<div className="skel" style={{ height: 420 }} />}>
          <LazySkillTreeCanvas />
        </Suspense>
      )}
    </main>
  );
}

export default JourneyView;
