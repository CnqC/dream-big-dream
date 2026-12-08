import { useState } from 'react';
import { Check } from 'lucide-react';
import { READINESS_ITEMS } from '../../data/curriculum-data';
import { useLearningStore } from '../../stores/useLearningStore';
import { Button, ProgressBar } from '../../ui/primitives';

const GROUPS: ReadonlyArray<{
  category: 'technical' | 'portfolio';
  title: string;
}> = [
  { category: 'technical', title: 'Kỹ thuật' },
  { category: 'portfolio', title: 'Hồ sơ' },
];

export function JobsPanel() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const toggleReadinessCheck = useLearningStore((s) => s.toggleReadinessCheck);
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});

  const doneCount = READINESS_ITEMS.filter((item) =>
    Boolean(snapshot.readinessChecks[item.id]),
  ).length;

  const toggleDetail = (id: string) => {
    setOpenDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div className="overall">
        <ProgressBar
          value={doneCount}
          max={READINESS_ITEMS.length}
          ariaLabel="Sẵn sàng ứng tuyển"
        />
        <span className="mono muted" style={{ fontSize: 'var(--t-xs)' }}>
          {doneCount}/{READINESS_ITEMS.length}
        </span>
      </div>

      {GROUPS.map((group) => {
        const items = READINESS_ITEMS.filter(
          (item) => item.category === group.category,
        );
        return (
          <section key={group.category}>
            <h2
              className="h-md"
              style={{ marginBottom: 'var(--s-2)' }}
            >
              {group.title}
            </h2>
            <div>
              {items.map((item) => {
                const checked = Boolean(snapshot.readinessChecks[item.id]);
                const detailOpen = Boolean(openDetails[item.id]);
                return (
                  <div
                    key={item.id}
                    style={{ borderBottom: '1px solid var(--line)' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--s-2)',
                      }}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        className="check-row"
                        style={{ flex: 1, minWidth: 0 }}
                        onClick={() => toggleReadinessCheck(item.id)}
                      >
                        <span
                          className={`check-box ${checked ? 'on' : ''}`.trim()}
                          aria-hidden="true"
                        >
                          {checked && <Check size={12} strokeWidth={3} />}
                        </span>
                        <span>{item.label}</span>
                      </button>
                      <Button
                        variant="link"
                        aria-expanded={detailOpen}
                        onClick={() => toggleDetail(item.id)}
                      >
                        Chi tiết
                      </Button>
                    </div>
                    {detailOpen && (
                      <p
                        className="muted"
                        style={{
                          fontSize: 'var(--t-xs)',
                          margin: '0 0 var(--s-3) calc(20px + var(--s-3))',
                        }}
                      >
                        {item.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}

export default JobsPanel;
