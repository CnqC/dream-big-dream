import { WEEKS } from '../../data/curriculum-data';
import { useLearningStore } from '../../stores/useLearningStore';
import { Accordion } from '../../ui/primitives';
import { pickNextTask, shouldShowReflection } from '../../ui/selectors';
import { NextTaskHero } from './NextTaskHero';
import { ReflectionCard } from './ReflectionCard';
import { ResumeBar } from './ResumeBar';
import { WeekHeader } from './WeekHeader';
import { WeekTaskList } from './WeekTaskList';

export function TodayView() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const week =
    WEEKS.find((w) => w.weekNumber === snapshot.currentWeek) ?? WEEKS[0];
  const showReflect =
    shouldShowReflection(snapshot) && pickNextTask(snapshot) !== null;

  return (
    <main className="page focus stack">
      <WeekHeader />
      <ResumeBar />
      <NextTaskHero />
      {showReflect && <ReflectionCard />}
      <WeekTaskList />
      {week && (
        <section>
          <Accordion title="Mục tiêu tuần">
            <p style={{ marginTop: 0 }}>{week.objective}</p>
            <b
              style={{
                display: 'block',
                marginBottom: 'var(--s-2)',
                color: 'var(--fg)',
              }}
            >
              Nộp cuối tuần
            </b>
            <ul>
              {week.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Accordion>
        </section>
      )}
    </main>
  );
}
