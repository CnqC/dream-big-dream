import { type FormEvent, useEffect, useState } from 'react';
import { Check, Cloud, FilePlus2, X } from 'lucide-react';
import { BOARDS, TASKS } from '../../data/curriculum-data';
import type { BoardId, TaskPriority } from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';

export interface AddSourceModalProps {
  open?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
  defaultBoardId?: BoardId;
}

export function AddSourceModal({ open, isOpen, onClose, defaultBoardId }: AddSourceModalProps) {
  const visible = open ?? isOpen ?? true;
  const snapshot = useLearningStore((s) => s.snapshot);
  const triggerCloudScrape = useLearningStore((s) => s.triggerCloudScrape);
  const addCustomSource = useLearningStore((s) => s.addCustomSource);

  const [mode, setMode] = useState<'cloud' | 'instant'>('cloud');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [boardId, setBoardId] = useState<BoardId>(defaultBoardId ?? 'BOARD-01');
  const [taskId, setTaskId] = useState('B1-T01');
  const [weekNumber, setWeekNumber] = useState(String(snapshot.currentWeek));
  const [priority, setPriority] = useState<TaskPriority>('P1');
  const [readMinutes, setReadMinutes] = useState('25');
  const [guidedNote, setGuidedNote] = useState('');
  const [scrapedMarkdown, setScrapedMarkdown] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    const firstBoardTask = TASKS.find((t) => t.boardId === boardId);
    if (firstBoardTask) {
      setTaskId(firstBoardTask.id);
      setWeekNumber(String(firstBoardTask.weekNumber));
    }
  }, [boardId]);

  useEffect(() => {
    if (!visible || !onClose) return undefined;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  if (!visible) return null;

  const boardTasks = TASKS.filter((t) => t.boardId === boardId);
  const inputCls = 'w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--fg-primary)]';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (mode === 'cloud') {
      setSubmitting(true);
      try {
        await triggerCloudScrape({ url: url.trim(), title: title.trim(), boardId, taskId, weekNumber, priority, guidedNote: guidedNote.trim() });
        setFeedback({ ok: true, text: 'Đã gửi lệnh Cloud Scrape lên GitHub Actions. Nguồn Markdown sạch sẽ tự động cập nhật sau ~15 giây.' });
        setUrl('');
        setTitle('');
      } catch (err) {
        setFeedback({ ok: false, text: err instanceof Error ? err.message : 'Không thể kích hoạt GitHub Actions. Hãy chuyển sang Lưu Nhanh Offline-First.' });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    try {
      const created = addCustomSource({
        title: title.trim(),
        url: url.trim(),
        boardId,
        taskIds: [taskId],
        weekNumbers: [Math.min(24, Math.max(1, Number(weekNumber) || 1))],
        priority,
        estimatedReadMinutes: Number(readMinutes) || 20,
        guidedPointerVi: guidedNote.trim() || 'Đọc đối chiếu trực tiếp với Task đã gắn.',
        scrapedMarkdown: scrapedMarkdown.trim() || `# ${title.trim()}\n\nNguồn tham khảo: ${url.trim()}\n\n${guidedNote.trim()}`,
      });
      setFeedback({ ok: true, text: `Đã lưu nguồn [${created.id}] vào Kho Source và đính trực tiếp lên Skill-Tree.` });
      setUrl('');
      setTitle('');
      setScrapedMarkdown('');
    } catch {
      setFeedback({ ok: false, text: 'Vui lòng nhập URL hợp lệ (https://...) và tiêu đề tài liệu.' });
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="add-source-heading" className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <h2 id="add-source-heading" className="font-display-editorial text-xl font-semibold text-[var(--fg-primary)]">Cào hoặc Thêm Nguồn Tài Liệu Mới</h2>
            <p className="mt-0.5 text-sm text-[var(--fg-secondary)]">Đính trực tiếp tài liệu mới vào Board, Task trên Skill-Tree và trình đọc Split-Reader.</p>
          </div>
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Đóng cửa sổ thêm nguồn mới" className="interactive-lift rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]">
              <X size={16} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1.5">
          <button
            type="button"
            onClick={() => { setMode('cloud'); setFeedback(null); }}
            className="interactive-lift inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold"
            style={{ backgroundColor: mode === 'cloud' ? 'var(--bg-surface)' : 'transparent', color: mode === 'cloud' ? 'var(--fg-primary)' : 'var(--fg-secondary)' }}
          >
            <Cloud size={16} strokeWidth={1.75} />
            <span>GitHub Actions Python Scraper (0MB RAM)</span>
          </button>
          <button
            type="button"
            onClick={() => { setMode('instant'); setFeedback(null); }}
            className="interactive-lift inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold"
            style={{ backgroundColor: mode === 'instant' ? 'var(--bg-surface)' : 'transparent', color: mode === 'instant' ? 'var(--fg-primary)' : 'var(--fg-secondary)' }}
          >
            <FilePlus2 size={16} strokeWidth={1.75} />
            <span>Lưu Nhanh Ngay Lập Tức (Offline-First)</span>
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 px-6 py-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="src-url" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">URL tài liệu gốc</label>
              <input id="src-url" type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://docs.langchain.com/..." className={`font-mono-code ${inputCls}`} />
            </div>
            <div>
              <label htmlFor="src-title" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Tiêu đề hiển thị</label>
              <input id="src-title" type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ví dụ: LangGraph Subgraphs & Command API" className={inputCls} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <label htmlFor="src-board" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Board</label>
              <select id="src-board" value={boardId} onChange={(e) => setBoardId(e.target.value as BoardId)} className={inputCls}>
                {BOARDS.map((b) => <option key={b.id} value={b.id}>{b.id} ({b.versionTarget})</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="src-task" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Task đính kèm</label>
              <select id="src-task" value={taskId} onChange={(e) => setTaskId(e.target.value)} className={inputCls}>
                {boardTasks.map((t) => <option key={t.id} value={t.id}>{t.id} — {t.title}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="src-week" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Tuần (01–24)</label>
              <input id="src-week" type="number" min={1} max={24} value={weekNumber} onChange={(e) => setWeekNumber(e.target.value)} className={`font-mono-code tabular-nums ${inputCls}`} />
            </div>
            <div>
              <label htmlFor="src-priority" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Độ ưu tiên</label>
              <select id="src-priority" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)} className={inputCls}>
                <option value="P0">P0 (Bắt buộc)</option>
                <option value="P1">P1 (Chuẩn)</option>
                <option value="P2">P2 (Mở rộng)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="src-pointer" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Ghi chú dẫn đường Tiếng Việt</label>
            <input id="src-pointer" type="text" value={guidedNote} onChange={(e) => setGuidedNote(e.target.value)} placeholder="Chỉ đọc mục Checkpointer lifecycle trong 20 phút..." className={inputCls} />
          </div>

          {mode === 'instant' && (
            <div className="space-y-3">
              <div>
                <label htmlFor="src-mins" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Thời lượng đọc ước tính (phút)</label>
                <input id="src-mins" type="number" min={5} max={180} value={readMinutes} onChange={(e) => setReadMinutes(e.target.value)} className="font-mono-code w-32 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-[var(--fg-primary)] tabular-nums" />
              </div>
              <div>
                <label htmlFor="src-md" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Nội dung Markdown hoặc đoạn code trích lục</label>
                <textarea id="src-md" rows={4} value={scrapedMarkdown} onChange={(e) => setScrapedMarkdown(e.target.value)} placeholder="Dán nội dung Markdown hoặc ghi chú kỹ thuật để đọc trong Split-Reader..." className={`font-mono-code ${inputCls}`} />
              </div>
            </div>
          )}

          {feedback && (
            <div
              className="flex items-center gap-2 rounded-md px-3.5 py-2.5 text-xs font-medium"
              style={{ backgroundColor: feedback.ok ? 'var(--status-mastered-soft)' : 'var(--status-blocked-soft)', color: feedback.ok ? 'var(--status-mastered)' : 'var(--status-blocked)' }}
            >
              <Check size={16} strokeWidth={1.75} />
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="flex justify-end border-t border-[var(--border-subtle)] pt-4">
            <button type="submit" disabled={submitting} className="interactive-lift inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-60">
              {mode === 'cloud' ? <Cloud size={16} strokeWidth={1.75} /> : <FilePlus2 size={16} strokeWidth={1.75} />}
              <span>{mode === 'cloud' ? 'Kích hoạt GitHub Actions Scraper' : 'Lưu ngay vào Kho Source & Skill-Tree'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
