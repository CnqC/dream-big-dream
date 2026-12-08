import { BookOpen, ChevronRight, Code, Flag } from 'lucide-react';
import { TASKS } from '../../data/curriculum-data';
import type { CuratedSource } from '../../schemas/learning.schema';
import { getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { CTA, MASTERY, SHIFT, shortSourceTitle, shortTitle } from '../../ui/labels';
import {
  Button,
  MasteryBar,
  readToRing,
  Row,
  Segmented,
  type SegmentedOption,
} from '../../ui/primitives';
import {
  getShift,
  getWeekProgress,
  mastery,
  pickNextTask,
  unmetPrerequisites,
  type Shift,
} from '../../ui/selectors';
import { useUiSession } from '../../ui/sessionState';

const SHIFT_OPTIONS: ReadonlyArray<SegmentedOption<Shift>> = [
  {
    value: 'read',
    label: SHIFT.read,
    icon: <BookOpen size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    value: 'code',
    label: SHIFT.code,
    icon: <Code size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
];

export function NextTaskHero() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const setCurrentWeek = useLearningStore((s) => s.setCurrentWeek);
  const openTaskInspector = useLearningStore((s) => s.openTaskInspector);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);

  const shiftOverride = useUiSession((s) => s.shiftOverride);
  const setShiftOverride = useUiSession((s) => s.setShiftOverride);
  const openOverlay = useUiSession((s) => s.openOverlay);

  const shift = shiftOverride ?? getShift();
  const nt = pickNextTask(snapshot);

  if (!nt) {
    const week = snapshot.currentWeek;
    const { passed, total } = getWeekProgress(snapshot);
    return (
      <section className="card hero" aria-label="Hoàn thành tuần">
        <div className="hero-label" style={{ marginTop: 0 }}>
          Tuần {week}
        </div>
        <h2>Xong tuần này rồi</h2>
        <div className="hero-meta">
          <span>
            {passed}/{total} bài đạt {MASTERY[3].short}
          </span>
        </div>
        <div className="actions">
          <Button
            variant="primary"
            onClick={() => openOverlay({ kind: 'reflection' })}
          >
            <Flag size={20} strokeWidth={1.75} aria-hidden="true" />
            <span>{CTA.reflect}</span>
          </Button>
          <Button
            variant="secondary"
            disabled={week >= 24}
            onClick={() => setCurrentWeek(week + 1)}
          >
            {CTA.nextWeek}
          </Button>
        </div>
      </section>
    );
  }

  const lv = mastery(snapshot, nt.id);
  const unmet = unmetPrerequisites(snapshot, nt);
  const sourceById = new Map(getAllSources(snapshot).map((s) => [s.id, s]));
  const taskSources = nt.sourceIds
    .map((id) => sourceById.get(id))
    .filter((s): s is CuratedSource => Boolean(s));
  const topSources = taskSources.slice(0, 3);
  const nextSrc = taskSources.find(
    (s) => (snapshot.sourceProgress[s.id]?.status ?? 'unread') !== 'digested',
  );

  return (
    <section className="card hero" aria-label="Việc tiếp theo">
      <Segmented
        ariaLabel="Ca học"
        options={SHIFT_OPTIONS}
        value={shift}
        onChange={setShiftOverride}
      />

      <div className="hero-label">Việc tiếp theo</div>
      <h2>{shortTitle(nt.id, nt.title)}</h2>
      <div style={{ marginTop: 'var(--s-3)' }}>
        <MasteryBar level={lv} showLabel />
      </div>

      {unmet.length > 0 && (
        <div className="hero-warn">
          Nên xong trước:{' '}
          {unmet
            .map((id) => {
              const pre = TASKS.find((t) => t.id === id);
              return shortTitle(id, pre?.title ?? id);
            })
            .join(', ')}
        </div>
      )}

      {shift === 'read' ? (
        <>
          {topSources.length > 0 && (
            <div className="rows" style={{ marginTop: 'var(--s-4)' }}>
              {topSources.map((src) => {
                const status = snapshot.sourceProgress[src.id]?.status;
                return (
                  <Row
                    key={src.id}
                    ring={readToRing(status)}
                    title={shortSourceTitle(src.title)}
                    right={
                      <>
                        <span className="mono muted" style={{ fontSize: 'var(--t-xs)' }}>
                          {src.estimatedReadMinutes}′
                        </span>
                        <ChevronRight size={16} strokeWidth={1.75} className="muted" />
                      </>
                    }
                    onClick={() => openSourceReader(src.id)}
                  />
                );
              })}
            </div>
          )}

          <div className="actions">
            {nextSrc ? (
              <Button variant="primary" onClick={() => openSourceReader(nextSrc.id)}>
                <BookOpen size={20} strokeWidth={1.75} aria-hidden="true" style={{ flex: 'none' }} />
                <span className="ell">
                  {CTA.readNext}
                  <span className="hide-m">: {shortSourceTitle(nextSrc.title)}</span>
                </span>
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setShiftOverride('code')}>
                Đã đọc đủ · Sang ca code
              </Button>
            )}
            <Button
              variant="secondary"
              onClick={() => openOverlay({ kind: 'checkin', taskId: nt.id })}
            >
              {CTA.finishSession}
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="hero-meta">
            <span>{nt.instructions.length} bước</span>
            <span>1 bài tập</span>
            <span>Twist 15′</span>
          </div>

          <div className="actions">
            <Button
              variant="primary"
              onClick={() => openTaskInspector(nt.id)}
            >
              <Code size={20} strokeWidth={1.75} aria-hidden="true" />
              <span>{CTA.startCode}</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => openOverlay({ kind: 'checkin', taskId: nt.id })}
            >
              {CTA.finishSession}
            </Button>
          </div>
        </>
      )}

      <div style={{ marginTop: 'var(--s-4)' }}>
        <Button variant="link" onClick={() => openTaskInspector(nt.id)}>
          Xem chi tiết bài
        </Button>
      </div>
    </section>
  );
}
