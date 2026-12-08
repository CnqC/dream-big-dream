import { Fragment } from 'react';
import { Check, ChevronDown, Lock, Unlock } from 'lucide-react';
import type {
  BoardSpec,
  LearningStateSnapshot,
  TaskSpec,
} from '../../schemas/learning.schema';
import { PRIORITY_TAG, shortTitle, STAGE } from '../../ui/labels';
import { MasteryBar, masteryToRing, Row } from '../../ui/primitives';
import { isPassed, mastery } from '../../ui/selectors';

export interface StageAccordionProps {
  board: BoardSpec;
  tasks: TaskSpec[];
  snapshot: LearningStateSnapshot;
  isCurrent: boolean;
  defaultOpen?: boolean;
  onOpenTask: (taskId: string) => void;
}

export function StageAccordion({
  board,
  tasks,
  snapshot,
  isCurrent,
  defaultOpen = false,
  onOpenTask,
}: StageAccordionProps) {
  const boardTasks = [...tasks].sort(
    (a, b) => a.weekNumber - b.weekNumber || a.id.localeCompare(b.id),
  );
  const passedInBoard = boardTasks.filter((t) => isPassed(snapshot, t.id)).length;
  const done = boardTasks.length > 0 && passedInBoard === boardTasks.length;
  const weeks = Array.from(new Set(boardTasks.map((t) => t.weekNumber)));
  const snumTone = done ? 'done' : isCurrent ? 'cur' : '';

  return (
    <details className="acc stage-acc" open={defaultOpen}>
      <summary>
        <span className={`snum ${snumTone}`.trim()} aria-hidden="true">
          {done ? <Check size={16} strokeWidth={2.25} /> : board.number}
        </span>
        <span className="stxt">
          <b>{STAGE[board.id].name}</b>
          <small className="mono">
            {board.versionTarget} · Tuần {board.startWeek}–{board.endWeek} ·{' '}
            {passedInBoard}/{boardTasks.length}
          </small>
        </span>
        <ChevronDown
          size={16}
          strokeWidth={1.75}
          className="acc-chev"
          aria-hidden="true"
        />
      </summary>

      <div className="acc-body">
        {weeks.map((wn) => (
          <Fragment key={wn}>
            <div className="wk-label">Tuần {wn}</div>
            <div className="rows stage-rows">
              {boardTasks
                .filter((t) => t.weekNumber === wn)
                .map((t) => {
                  const lv = mastery(snapshot, t.id);
                  return (
                    <Row
                      key={t.id}
                      ring={masteryToRing(lv)}
                      title={shortTitle(t.id, t.title)}
                      tag={PRIORITY_TAG[t.priority]}
                      right={<MasteryBar level={lv} mini />}
                      onClick={() => onOpenTask(t.id)}
                    />
                  );
                })}
            </div>
          </Fragment>
        ))}

        <details>
          <summary className="gate-bar">
            {done ? (
              <Unlock size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>
              Cổng {board.number} · {board.gateCriteria.length} tiêu chí
            </span>
          </summary>
          <ol
            style={{
              margin: 'var(--s-3) 0 0 64px',
              color: 'var(--fg-2)',
              fontSize: 'var(--t-sm)',
            }}
          >
            {board.gateCriteria.map((criterion, idx) => (
              <li key={`${board.gateId}-${idx}`}>{criterion}</li>
            ))}
          </ol>
        </details>
      </div>
    </details>
  );
}
