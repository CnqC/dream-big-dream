import { useState } from 'react';
import { COMPETENCIES } from '../../data/curriculum-data';
import {
  computeCompetencyLevel,
  useLearningStore,
} from '../../stores/useLearningStore';
import { Button, Chip } from '../../ui/primitives';

export function SkillsPanel() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const setCompetencyOverride = useLearningStore((s) => s.setCompetencyOverride);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <>
      <div>
        {COMPETENCIES.map((comp) => {
          const lv = computeCompetencyLevel(comp.id, snapshot);
          const shortName = comp.name.split(' (')[0] ?? comp.name;
          const isOpen = expandedId === comp.id;
          const hasOverride =
            typeof snapshot.competencyOverrides[comp.id] === 'number';

          return (
            <div
              key={comp.id}
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <button
                type="button"
                className="skill-row"
                aria-expanded={isOpen}
                onClick={() =>
                  setExpandedId((prev) => (prev === comp.id ? null : comp.id))
                }
              >
                <span style={{ fontWeight: 500 }}>{shortName}</span>
                <span className="sbar" aria-hidden="true">
                  <i style={{ width: `${(lv / 4) * 100}%` }} />
                  <u style={{ left: `${(comp.targetLevel / 4) * 100}%` }} />
                </span>
                <span
                  className="mono muted"
                  style={{ fontSize: 'var(--t-xs)', textAlign: 'right' }}
                >
                  {lv}/{comp.targetLevel}
                </span>
              </button>

              {isOpen && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--s-2)',
                    paddingBottom: 'var(--s-3)',
                    flexWrap: 'wrap',
                  }}
                >
                  <Chip
                    disabled={lv <= 0}
                    aria-label={`Giảm ${shortName} 0.5`}
                    onClick={() =>
                      setCompetencyOverride(comp.id, Math.max(0, lv - 0.5))
                    }
                  >
                    − 0.5
                  </Chip>
                  <Chip
                    disabled={lv >= 4}
                    aria-label={`Tăng ${shortName} 0.5`}
                    onClick={() =>
                      setCompetencyOverride(comp.id, Math.min(4, lv + 0.5))
                    }
                  >
                    + 0.5
                  </Chip>
                  {hasOverride && (
                    <Button
                      variant="link"
                      onClick={() => setCompetencyOverride(comp.id, null)}
                    >
                      Về tự động
                    </Button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="muted" style={{ fontSize: 'var(--t-xs)' }}>
        Vạch đen = mục tiêu. Điểm tự tăng khi bài liên quan đạt Tự code.
      </p>
    </>
  );
}

export default SkillsPanel;
