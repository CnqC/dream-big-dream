import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, LifeBuoy, Pause, Play, RotateCcw, Timer, X } from 'lucide-react';
import { TASKS } from '../../data/curriculum-data';
import { buildMentorCheckinMarkdown } from '../../lib/github-sync';
import { useLearningStore } from '../../stores/useLearningStore';

export interface BugTimeboxWidgetProps {
  open?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

const FORTY_FIVE_MINUTES_SECONDS = 45 * 60;

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

export function BugTimeboxWidget({ open, isOpen, onClose }: BugTimeboxWidgetProps) {
  const visible = open ?? isOpen ?? true;
  const snapshot = useLearningStore((s) => s.snapshot);
  const selectedTaskId = useLearningStore((s) => s.selectedTaskId);
  const setActiveBlockerNote = useLearningStore((s) => s.setActiveBlockerNote);

  const defaultTaskId = useMemo(() => {
    if (selectedTaskId && TASKS.some((t) => t.id === selectedTaskId)) return selectedTaskId;
    return TASKS.find((t) => t.weekNumber === snapshot.currentWeek)?.id ?? TASKS[0]?.id ?? 'B1-T01';
  }, [selectedTaskId, snapshot.currentWeek]);

  const [secondsLeft, setSecondsLeft] = useState(FORTY_FIVE_MINUTES_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [taskId, setTaskId] = useState(defaultTaskId);
  const [traceback, setTraceback] = useState('');
  const [hypothesis, setHypothesis] = useState(snapshot.activeBlockerNote);
  const [triedWhat, setTriedWhat] = useState('');
  const [copiedNotice, setCopiedNotice] = useState('');

  useEffect(() => { setTaskId(defaultTaskId); }, [defaultTaskId]);

  useEffect(() => {
    if (!isRunning) return undefined;
    const handle = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) { setIsRunning(false); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(handle);
  }, [isRunning]);

  useEffect(() => {
    if (!visible || !onClose) return undefined;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  if (!visible) return null;

  const activeTask = TASKS.find((t) => t.id === taskId);
  const isTimeUp = secondsLeft === 0;
  const areaCls = 'w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--fg-primary)]';

  const handleCopyMentorPacket = async () => {
    const markdown = buildMentorCheckinMarkdown({ snapshot, task: activeTask, traceback, hypothesis, triedWhat });
    if (hypothesis.trim()) setActiveBlockerNote(hypothesis.trim());
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedNotice('Đã chép Gói hỏi AI Mentor (Socratic) vào Clipboard. Hãy dán vào khung chat Mentor.');
    } catch {
      setCopiedNotice('Không thể truy cập Clipboard tự động. Hãy kiểm tra quyền trình duyệt.');
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="bug-timebox-heading" className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <h2 id="bug-timebox-heading" className="font-display-editorial text-xl font-semibold text-[var(--fg-primary)]">Đồng hồ Gỡ Bug 45 Phút</h2>
            <p className="mt-0.5 text-sm text-[var(--fg-secondary)]">Tự khoanh vùng nguyên nhân tối đa 45 phút trước khi đóng gói hỏi AI Mentor theo chuẩn Socratic.</p>
          </div>
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Đóng hộp công cụ gỡ bug" className="interactive-lift rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]">
              <X size={16} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 py-4">
          <div className="flex items-center gap-3">
            <Timer size={16} strokeWidth={1.75} className="text-[var(--accent-primary)]" />
            <span className="font-mono-code text-3xl font-semibold tabular-nums" style={{ color: isTimeUp ? 'var(--status-blocked)' : 'var(--fg-primary)' }}>
              {formatCountdown(secondsLeft)}
            </span>
            <span className="rounded bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--fg-secondary)]">
              {isTimeUp ? 'Hết 45 phút — Mở gói cầu cứu Socratic' : isRunning ? 'Đang tự điều tra lỗi' : 'Đang tạm dừng'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="interactive-lift inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-medium text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]"
            >
              {isRunning ? <Pause size={16} strokeWidth={1.75} /> : <Play size={16} strokeWidth={1.75} />}
              <span>{isRunning ? 'Tạm dừng' : 'Bắt đầu đếm'}</span>
            </button>
            <button
              type="button"
              onClick={() => { setIsRunning(false); setSecondsLeft(FORTY_FIVE_MINUTES_SECONDS); setCopiedNotice(''); }}
              className="interactive-lift inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-canvas)]"
            >
              <RotateCcw size={16} strokeWidth={1.75} />
              <span>Đặt lại 45:00</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div>
            <label htmlFor="timebox-task-select" className="mb-1.5 block text-sm font-medium text-[var(--fg-primary)]">Task đang gặp lỗi</label>
            <select id="timebox-task-select" value={taskId} onChange={(e) => setTaskId(e.target.value)} className={areaCls}>
              {TASKS.map((t) => <option key={t.id} value={t.id}>[{t.id}] Tuần {String(t.weekNumber).padStart(2, '0')} — {t.title}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="timebox-traceback" className="mb-1.5 block text-sm font-medium text-[var(--fg-primary)]">Traceback lỗi hoặc triệu chứng thực tế</label>
            <textarea
              id="timebox-traceback"
              rows={3}
              value={traceback}
              onChange={(e) => setTraceback(e.target.value)}
              placeholder="Dán dòng lỗi Python / pytest / PostgreSQL hoặc hành vi lệch kỳ vọng..."
              className="font-mono-code w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--fg-primary)]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="timebox-hypothesis" className="mb-1.5 block text-sm font-medium text-[var(--fg-primary)]">Giả thuyết của tôi</label>
              <textarea id="timebox-hypothesis" rows={3} value={hypothesis} onChange={(e) => setHypothesis(e.target.value)} placeholder="Tôi nghi nguyên nhân nằm ở tầng nào và vì sao..." className={areaCls} />
            </div>
            <div>
              <label htmlFor="timebox-tried" className="mb-1.5 block text-sm font-medium text-[var(--fg-primary)]">Những cách đã thử</label>
              <textarea id="timebox-tried" rows={3} value={triedWhat} onChange={(e) => setTriedWhat(e.target.value)} placeholder="Đã in biến nào, đọc mục docs nào, chạy test thu hẹp nào..." className={areaCls} />
            </div>
          </div>

          {copiedNotice && (
            <div className="flex items-center gap-2 rounded-md bg-[var(--status-mastered-soft)] px-3.5 py-2.5 text-sm text-[var(--status-mastered)]">
              <Check size={16} strokeWidth={1.75} />
              <span>{copiedNotice}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
              <LifeBuoy size={16} strokeWidth={1.75} />
              <span>Gói xuất ra khóa cứng điều khoản yêu cầu AI không viết code giải hộ.</span>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyMentorPacket()}
              className="interactive-lift inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]"
            >
              <Copy size={16} strokeWidth={1.75} />
              <span>Copy Gói Hỏi AI Mentor (Không Giải Hộ)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
