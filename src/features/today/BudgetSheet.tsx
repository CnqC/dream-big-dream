import type { WeeklyBudgetMode } from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';
import { BUDGET } from '../../ui/labels';
import { Sheet, showToast } from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

const BUDGET_OPTIONS: ReadonlyArray<{
  mode: WeeklyBudgetMode;
  hint: string;
}> = [
  { mode: 'busy_8_10', hint: 'Chỉ giữ bài bắt buộc' },
  { mode: 'standard_10_12', hint: 'Bắt buộc + nên làm' },
  { mode: 'optimal_15_18', hint: 'Làm hết, kể cả bài thêm' },
];

export function BudgetSheet() {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const currentMode = useLearningStore((s) => s.snapshot.weeklyBudgetMode);
  const setWeeklyBudgetMode = useLearningStore((s) => s.setWeeklyBudgetMode);

  const isOpen = overlay?.kind === 'budget';

  return (
    <Sheet
      open={isOpen}
      onClose={closeOverlay}
      variant="modal"
      title="Sức tuần này"
      ariaLabel="Sức tuần này"
    >
      <div className="levels" role="radiogroup" aria-label="Sức tuần này">
        {BUDGET_OPTIONS.map(({ mode, hint }) => {
          const checked = currentMode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="radio"
              data-autofocus={checked ? 'true' : undefined}
              aria-checked={checked}
              className="level-card"
              onClick={() => {
                setWeeklyBudgetMode(mode);
                closeOverlay();
                showToast(`Đã đổi sức tuần: ${BUDGET[mode].short}`);
              }}
            >
              <span>
                <b>
                  {BUDGET[mode].short}{' '}
                  <span className="mono muted" style={{ fontWeight: 400 }}>
                    {BUDGET[mode].hours}
                  </span>
                </b>
                <small>{hint}</small>
              </span>
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}
