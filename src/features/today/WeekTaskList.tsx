import { useState } from 'react';
import type { TaskSpec } from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';
import { BUDGET, PRIORITY_TAG, shortTitle } from '../../ui/labels';
import { MasteryBar, masteryToRing, Row } from '../../ui/primitives';
import { getWeekTasks, mastery } from '../../ui/selectors';

export function WeekTaskList() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);

  const mode = snapshot.weeklyBudgetMode;
  const scopeKey = `${snapshot.currentWeek}:${mode}`;
  const [expandedScope, setExpandedScope] = useState<string | null>(null);
  const showHidden = expandedScope === scopeKey;

  const { visible, hidden } = getWeekTasks(snapshot);

  const renderTask = (task: TaskSpec) => {
    const lv = mastery(snapshot, task.id);
    return (
      <Row
        key={task.id}
        ring={masteryToRing(lv)}
        title={shortTitle(task.id, task.title)}
        tag={PRIORITY_TAG[task.priority]}
        right={<MasteryBar level={lv} mini />}
        onClick={() => openTaskInspector(task.id)}
      />
    );
  };

  return (
    <section aria-label="Cả tuần">
      <div className="sect-title">
        <h3>Cả tuần</h3>
        <span className="muted" style={{ fontSize: 'var(--t-xs)' }}>
          {BUDGET[mode].hours}
        </span>
      </div>

      <div className="rows">
        {visible.map(renderTask)}
        {hidden.length > 0 &&
          (showHidden ? (
            hidden.map(renderTask)
          ) : (
            <button
              type="button"
              className="ghostrow"
              onClick={() => setExpandedScope(scopeKey)}
            >
              + {hidden.length} bài phụ đang ẩn (tuần {BUDGET[mode].short.toLowerCase()})
            </button>
          ))}
      </div>
    </section>
  );
}
