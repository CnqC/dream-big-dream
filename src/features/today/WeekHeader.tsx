import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { getBoardForWeek, useLearningStore } from '../../stores/useLearningStore';
import { BUDGET, STAGE } from '../../ui/labels';
import { Chip, IconButton } from '../../ui/primitives';
import {
  getWeekProgress,
  getWeekTasks,
  isPassed,
  mastery,
} from '../../ui/selectors';
import { useUiSession } from '../../ui/sessionState';

export function WeekHeader() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const setCurrentWeek = useLearningStore((s) => s.setCurrentWeek);
  const openOverlay = useUiSession((s) => s.openOverlay);

  const week = snapshot.currentWeek;
  const board = getBoardForWeek(week);
  const stage = board ? STAGE[board.id] : STAGE['BOARD-01'];
  const { visible } = getWeekTasks(snapshot, week);
  const { passed, total } = getWeekProgress(snapshot);

  return (
    <section aria-label="Tuần hiện tại">
      <div className="weekhead">
        <div className="weeknav">
          <IconButton
            aria-label="Tuần trước"
            disabled={week <= 1}
            onClick={() => setCurrentWeek(week - 1)}
          >
            <ChevronLeft size={20} strokeWidth={1.75} />
          </IconButton>

          <button
            type="button"
            className="weeknav-label"
            onClick={() => openOverlay({ kind: 'week' })}
          >
            Tuần {week}
            <small>/ 24</small>
          </button>

          <IconButton
            aria-label="Tuần sau"
            disabled={week >= 24}
            onClick={() => setCurrentWeek(week + 1)}
          >
            <ChevronRight size={20} strokeWidth={1.75} />
          </IconButton>
        </div>

        <Chip onClick={() => openOverlay({ kind: 'budget' })}>
          <span>Sức tuần: {BUDGET[snapshot.weeklyBudgetMode].short}</span>
          <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
        </Chip>
      </div>

      <div className="stage-line">
        <span>
          Chặng {stage.n} · {stage.name}
        </span>
        {board && <span className="mono muted">{board.versionTarget}</span>}
      </div>

      <div className="weekdots" aria-label={`Tiến độ tuần: ${passed}/${total} bài đạt`}>
        {visible.map((task) => {
          const lv = mastery(snapshot, task.id);
          const tone = isPassed(snapshot, task.id) ? 'ok' : lv > 0 ? 'doing' : '';
          return <span key={task.id} className={tone} />;
        })}
        <em>
          {passed}/{total} bài đạt
        </em>
      </div>
    </section>
  );
}
