import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Calendar, CheckCircle2, Clock, Moon, Save, SlidersHorizontal, Sun } from 'lucide-react';
import { BOARDS, TASKS, WEEKS } from '../../data/curriculum-data';
import type { MasteryLevel, WeeklyBudgetMode } from '../../schemas/learning.schema';
import { getAllSources, isTaskDeferrableInMode, useLearningStore } from '../../stores/useLearningStore';

const BUDGET_OPTIONS: { id: WeeklyBudgetMode; label: string }[] = [
  { id: 'busy_8_10', label: '8–10h (Tuần Bận — Chỉ giữ P0)' },
  { id: 'standard_10_12', label: '10–12h (Chuẩn)' },
  { id: 'optimal_15_18', label: '15–18h (Tối ưu)' },
];
const MASTERY_STEPS: MasteryLevel[] = [0, 1, 2, 3, 4];
const padWeek = (n: number) => String(n).padStart(2, '0');

export function WeeklyCockpitView() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const { setCurrentWeek, setWeeklyBudgetMode, updateTaskProgress, openTaskInspector, openSourceReader, saveWeekReflection } = useLearningStore();

  const [selectedWeekNum, setSelectedWeekNum] = useState(snapshot.currentWeek);
  const [answers, setAnswers] = useState<string[]>(['', '', '']);
  const [retroNote, setRetroNote] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => { setSelectedWeekNum(snapshot.currentWeek); }, [snapshot.currentWeek]);

  const week = useMemo(() => WEEKS.find((w) => w.weekNumber === selectedWeekNum) ?? WEEKS[0], [selectedWeekNum]);
  const board = useMemo(() => BOARDS.find((b) => b.id === week?.boardId) ?? BOARDS[0], [week]);

  useEffect(() => {
    if (!week) return;
    const saved = snapshot.weekReflections[String(week.weekNumber)];
    setAnswers([saved?.answers[0] ?? '', saved?.answers[1] ?? '', saved?.answers[2] ?? '']);
    setRetroNote(saved?.weeklyRetroNote ?? '');
    setSavedNotice('');
  }, [week, snapshot.weekReflections]);

  const weekTasks = useMemo(() => (week ? TASKS.filter((t) => week.taskIds.includes(t.id) || t.weekNumber === week.weekNumber) : []), [week]);
  const weekSources = useMemo(() => {
    if (!week) return [];
    const taskIdSet = new Set(weekTasks.map((t) => t.id));
    return getAllSources(snapshot).filter((s) => s.weekNumbers.includes(week.weekNumber) || s.taskIds.some((id) => taskIdSet.has(id)));
  }, [week, weekTasks, snapshot]);

  if (!week) return null;

  const readSourceCount = weekSources.filter((s) => (snapshot.sourceProgress[s.id]?.status ?? 'unread') !== 'unread').length;
  const isActiveWeek = week.weekNumber === snapshot.currentWeek;

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-6 lg:px-6">
      <section className="space-y-4 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2.5">
            <Calendar size={16} strokeWidth={1.75} className="shrink-0 text-[var(--accent-primary)]" />
            <label htmlFor="cockpit-week-select" className="text-sm font-medium text-[var(--fg-secondary)]">Chọn nhanh Tuần 01–24:</label>
            <select id="cockpit-week-select" value={week.weekNumber} onChange={(e) => setSelectedWeekNum(Number(e.target.value))} className="w-full max-w-full min-w-0 truncate rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--fg-primary)] sm:w-auto sm:max-w-[460px]">
              {BOARDS.map((b) => (
                <optgroup key={b.id} label={`${b.id} (${b.versionTarget}) — ${b.title}`}>
                  {WEEKS.filter((w) => w.boardId === b.id).map((w) => <option key={w.weekNumber} value={w.weekNumber}>Tuần {padWeek(w.weekNumber)}: {w.title}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          {isActiveWeek ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--status-mastered-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--status-mastered)]">
              <CheckCircle2 size={16} strokeWidth={1.75} />
              <span className="tabular-nums">Tuần đang học hiện tại ({padWeek(week.weekNumber)}/24)</span>
            </span>
          ) : (
            <button type="button" onClick={() => setCurrentWeek(week.weekNumber)} className="interactive-lift inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]">
              <CheckCircle2 size={16} strokeWidth={1.75} />
              <span>Đặt làm tuần đang học</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {BOARDS.map((b) => (
            <div key={b.id} className="flex items-center gap-1">
              <span className="font-mono-code mr-1 text-xs text-[var(--fg-muted)]">{b.id.replace('BOARD-0', 'B')}</span>
              {WEEKS.filter((w) => w.boardId === b.id).map((w) => {
                const sel = w.weekNumber === week.weekNumber;
                return (
                  <button key={w.weekNumber} type="button" onClick={() => setSelectedWeekNum(w.weekNumber)} className="interactive-lift font-mono-code rounded px-2 py-1 text-xs font-medium tabular-nums" style={{ backgroundColor: sel ? 'var(--accent-primary)' : 'var(--bg-subtle)', color: sel ? 'var(--fg-on-accent)' : 'var(--fg-secondary)' }}>{padWeek(w.weekNumber)}</button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="pt-1">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-mono-code text-xs font-semibold text-[var(--accent-primary)]">{week.boardId} / {week.versionTarget}</span>
            <span className="font-mono-code text-xs text-[var(--fg-muted)]">{week.hoursBreakdown}</span>
            {board && <span className="text-xs text-[var(--fg-secondary)]">Quy tắc AI: {board.aiRule}</span>}
          </div>
          <h2 className="font-display-editorial mt-1 text-2xl font-semibold text-[var(--fg-primary)]">Tuần {padWeek(week.weekNumber)}: {week.title}</h2>
          <p className="reading-measure mt-1 text-sm text-[var(--fg-secondary)]">{week.objective}</p>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal size={16} strokeWidth={1.75} className="text-[var(--fg-muted)]" />
            <span className="text-xs font-medium text-[var(--fg-secondary)]">Quỹ giờ tuần này:</span>
            {BUDGET_OPTIONS.map((opt) => {
              const active = snapshot.weeklyBudgetMode === opt.id;
              return (
                <button key={opt.id} type="button" onClick={() => setWeeklyBudgetMode(opt.id)} className="interactive-lift rounded-md px-3 py-1.5 text-xs font-medium tabular-nums" style={{ backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-subtle)', color: active ? 'var(--fg-on-accent)' : 'var(--fg-primary)' }}>{opt.label}</button>
              );
            })}
          </div>
          {snapshot.weeklyBudgetMode === 'busy_8_10' && (
            <div className="flex items-start gap-2 rounded-md bg-[var(--status-active-soft)] px-3.5 py-2.5 text-xs text-[var(--status-active)]">
              <Clock size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" />
              <span>Chế độ Tuần Bận: {week.busyWeekFallback}</span>
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-8 border-b border-[var(--border-subtle)] pb-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              <Sun size={16} strokeWidth={1.75} className="text-[var(--accent-primary)]" />
              <h3 className="font-display-editorial text-lg font-semibold text-[var(--fg-primary)]">Ca Đọc &amp; Thiết Kế Ban Ngày (Laptop)</h3>
            </div>
            <ul className="divide-y divide-[var(--border-subtle)]">{week.daytimeTasks.map((item, idx) => <li key={idx} className="py-2.5 text-sm text-[var(--fg-primary)]">{item}</li>)}</ul>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
              <div className="flex items-center gap-2">
                <BookOpen size={16} strokeWidth={1.75} className="text-[var(--status-info)]" />
                <h4 className="font-display-editorial text-base font-semibold text-[var(--fg-primary)]">Nguồn Tài Liệu Đã Cào Tuần Này</h4>
              </div>
              <span className="font-mono-code text-xs text-[var(--fg-muted)] tabular-nums">Đã đọc {readSourceCount}/{weekSources.length} nguồn</span>
            </div>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {weekSources.map((src) => {
                const st = snapshot.sourceProgress[src.id]?.status ?? 'unread';
                const stLabel = st === 'digested' ? 'Đã nắm chắc' : st === 'skimmed' ? 'Đã đọc lướt' : 'Chưa đọc';
                return (
                  <li key={src.id} className="flex items-start justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--fg-primary)]">{src.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">{src.guidedPointerVi}</p>
                      <span className="font-mono-code mt-1 inline-block text-[11px] text-[var(--fg-muted)] tabular-nums">{src.provider} / {src.estimatedReadMinutes} phút / {stLabel}</span>
                    </div>
                    <button type="button" onClick={() => openSourceReader(src.id)} className="interactive-lift inline-flex shrink-0 items-center gap-1 rounded bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--accent-primary-soft)]">
                      <span>Split-Reader</span>
                      <ArrowUpRight size={16} strokeWidth={1.75} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              <Moon size={16} strokeWidth={1.75} className="text-[var(--accent-primary)]" />
              <h3 className="font-display-editorial text-lg font-semibold text-[var(--fg-primary)]">Ca Deep Work Gõ Code (21:15–23:00 &amp; Cuối Tuần)</h3>
            </div>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {weekTasks.map((task) => {
                const mastery = (snapshot.taskProgress[task.id]?.masteryLevel ?? 0) as MasteryLevel;
                const deferrable = isTaskDeferrableInMode(task.priority, snapshot.weeklyBudgetMode);
                return (
                  <li key={task.id} className="flex flex-wrap items-start justify-between gap-2 py-3.5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-code rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--fg-primary)]">{task.id}</span>
                        <span className="font-mono-code rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-primary)]">{task.priority}</span>
                        {deferrable && <span className="rounded bg-[var(--status-active-soft)] px-2 py-0.5 text-xs font-medium text-[var(--status-active)]">Có thể hoãn sang tuần sau</span>}
                      </div>
                      <button type="button" onClick={() => openTaskInspector(task.id)} className="text-left text-base font-semibold text-[var(--fg-primary)] hover:text-[var(--accent-primary)]">{task.title}</button>
                      <p className="text-xs text-[var(--fg-secondary)]">{task.eveningSlice}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {MASTERY_STEPS.map((lvl) => (
                        <button key={lvl} type="button" onClick={() => updateTaskProgress(task.id, { masteryLevel: lvl })} aria-label={`Đặt mức L${lvl} cho ${task.id}`} className="interactive-lift font-mono-code rounded px-2 py-1 text-xs font-medium tabular-nums" style={{ backgroundColor: mastery === lvl ? (lvl >= 3 ? 'var(--status-mastered)' : 'var(--accent-primary)') : 'var(--bg-subtle)', color: mastery === lvl ? 'var(--fg-on-accent)' : 'var(--fg-secondary)' }}>L{lvl}</button>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid gap-6 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-[var(--fg-primary)]">Deliverables cuối tuần</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--fg-secondary)]">{week.deliverables.map((d, i) => <li key={i}>— {d}</li>)}</ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--fg-primary)]">Acceptance Criteria</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--fg-secondary)]">{week.acceptanceCriteria.map((ac, i) => <li key={i}>— {ac}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display-editorial text-xl font-semibold text-[var(--fg-primary)]">Phòng Phản Biện Cuối Tuần (3 Câu Hỏi Reverse Grill)</h3>
            <p className="text-sm text-[var(--fg-secondary)]">Tự trả lời bằng lời của mình không nhìn tài liệu trước khi bước sang tuần kế tiếp.</p>
          </div>
          <button type="button" onClick={() => { saveWeekReflection(week.weekNumber, answers, retroNote); setSavedNotice(`Đã lưu phản biện Tuần ${padWeek(week.weekNumber)} vào bộ nhớ cục bộ.`); }} className="interactive-lift inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]">
            <Save size={16} strokeWidth={1.75} />
            <span>Lưu phản biện tuần</span>
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {week.reviewQuestions.slice(0, 3).map((q, idx) => (
            <label key={idx} className="block space-y-1.5">
              <span className="block text-xs font-medium text-[var(--fg-primary)]">Câu {idx + 1}: {q}</span>
              <textarea aria-label={`Câu trả lời phản biện ${idx + 1}`} rows={4} value={answers[idx] ?? ''} onChange={(e) => { const next = [...answers]; next[idx] = e.target.value; setAnswers(next); }} placeholder="Viết câu trả lời kỹ thuật ngắn gọn..." className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]" />
            </label>
          ))}
        </div>

        <div>
          <label htmlFor="week-retro-note" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Ghi chú tổng kết tuần &amp; điểm nghẽn cần lưu ý</label>
          <textarea id="week-retro-note" rows={2} value={retroNote} onChange={(e) => setRetroNote(e.target.value)} placeholder="Tổng kết điều đã làm chủ và lỗi sai đắt giá nhất trong tuần..." className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]" />
        </div>
        {savedNotice && <p className="text-xs font-medium text-[var(--status-mastered)]">{savedNotice}</p>}
      </section>
    </div>
  );
}
