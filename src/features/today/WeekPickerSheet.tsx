import { BOARDS, TASKS, WEEKS } from '../../data/curriculum-data';
import { useLearningStore } from '../../stores/useLearningStore';
import { STAGE } from '../../ui/labels';
import { Sheet } from '../../ui/primitives';
import { isPassed, mastery } from '../../ui/selectors';
import { useUiSession } from '../../ui/sessionState';

export function WeekPickerSheet() {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const snapshot = useLearningStore((s) => s.snapshot);
  const setCurrentWeek = useLearningStore((s) => s.setCurrentWeek);

  const isOpen = overlay?.kind === 'week';

  return (
    <Sheet
      open={isOpen}
      onClose={closeOverlay}
      variant="modal"
      title="Chọn tuần"
      ariaLabel="Chọn tuần"
      bodyClassName="gap5"
    >
      {BOARDS.map((board) => {
        const stage = STAGE[board.id];
        const weeks = WEEKS.filter((w) => w.boardId === board.id);
        return (
          <div key={board.id}>
            <p className="q-label" style={{ marginBottom: 'var(--s-2)' }}>
              Chặng {stage.n} · {stage.name}
            </p>
            <div className="wgrid">
              {weeks.map((w) => {
                const ts = TASKS.filter((t) => t.weekNumber === w.weekNumber);
                const all =
                  ts.length > 0 && ts.every((t) => isPassed(snapshot, t.id));
                const some = ts.some((t) => mastery(snapshot, t.id) > 0);
                const isCur = w.weekNumber === snapshot.currentWeek;
                const tone = all ? 'ok' : some ? 'doing' : '';

                return (
                  <button
                    key={w.weekNumber}
                    type="button"
                    data-autofocus={isCur ? 'true' : undefined}
                    aria-current={isCur ? 'true' : undefined}
                    aria-label={`Tuần ${w.weekNumber}`}
                    className={`wcell ${tone} ${isCur ? 'cur' : ''}`.trim()}
                    onClick={() => {
                      setCurrentWeek(w.weekNumber);
                      closeOverlay();
                    }}
                  >
                    {w.weekNumber}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </Sheet>
  );
}
