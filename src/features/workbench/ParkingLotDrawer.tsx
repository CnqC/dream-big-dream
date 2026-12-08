import { type FormEvent, useEffect, useState } from 'react';
import { Lightbulb, Lock, Plus, Trash2, X } from 'lucide-react';
import type { ParkedIdea } from '../../schemas/learning.schema';
import { useLearningStore } from '../../stores/useLearningStore';

export interface ParkingLotDrawerProps {
  open?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export function ParkingLotDrawer({ open, isOpen, onClose }: ParkingLotDrawerProps) {
  const visible = open ?? isOpen ?? true;
  const parkedIdeas = useLearningStore((s) => s.snapshot.parkedIdeas);
  const addParkedIdea = useLearningStore((s) => s.addParkedIdea);
  const removeParkedIdea = useLearningStore((s) => s.removeParkedIdea);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ParkedIdea['category']>('tech_tool');
  const [unlockGate, setUnlockGate] = useState('Sau Gate M4 (Tuần 18)');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!visible || !onClose) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  if (!visible) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    addParkedIdea({
      title: title.trim(),
      category,
      unlockGate: unlockGate.trim() || 'Sau khi hoàn thành Board hiện tại',
      note: note.trim(),
    });
    setTitle('');
    setNote('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="parking-lot-heading"
      className="fixed inset-0 z-50 flex justify-end bg-[var(--bg-overlay)]"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-drawer)]">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <Lightbulb size={16} strokeWidth={1.75} className="text-[var(--accent-primary)]" />
              <h2 id="parking-lot-heading" className="font-display-editorial text-xl font-semibold text-[var(--fg-primary)]">
                Bãi Đỗ Ý Tưởng (IDEA-PARKING-LOT)
              </h2>
            </div>
            <p className="mt-1 text-sm text-[var(--fg-secondary)]">
              Ghi nhanh công nghệ hoặc tính năng mới trong 15 giây rồi quay lại trục chính Personal Workforce.
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng ngăn kéo bãi đỗ ý tưởng"
              className="interactive-lift rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 py-4">
          <div>
            <label htmlFor="park-title" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">
              Tên công nghệ hoặc ý tưởng
            </label>
            <input
              id="park-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Thử nghiệm Temporal hoặc GraphRAG..."
              className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="park-category" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">
                Phân loại
              </label>
              <select
                id="park-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ParkedIdea['category'])}
                className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]"
              >
                <option value="tech_tool">Công nghệ / Tool mới</option>
                <option value="feature_idea">Ý tưởng tính năng</option>
              </select>
            </div>
            <div>
              <label htmlFor="park-gate" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">
                Cổng mở khóa cho phép xem lại
              </label>
              <input
                id="park-gate"
                type="text"
                value={unlockGate}
                onChange={(e) => setUnlockGate(e.target.value)}
                placeholder="Sau Gate M4 (Tuần 18)"
                className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="park-note" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">
              Ghi chú ngắn
            </label>
            <input
              id="park-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Lý do tạm hoãn để không đổi stack giữa chừng..."
              className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]"
            />
          </div>

          <button
            type="submit"
            className="interactive-lift inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-medium text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]"
          >
            <Plus size={16} strokeWidth={1.75} />
            <span>Đỗ vào bãi chờ (15 giây)</span>
          </button>
        </form>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-3 flex items-center justify-between text-xs text-[var(--fg-muted)]">
            <span>Danh mục đang đỗ an toàn</span>
            <span className="font-mono-code tabular-nums">{parkedIdeas.length} mục</span>
          </div>

          {parkedIdeas.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--fg-muted)]">
              Chưa có ý tưởng nào trong bãi đỗ. Tâm trí đang tập trung 100% vào tuần hiện tại.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {parkedIdeas.map((idea) => {
                const isTech = idea.category === 'tech_tool';
                return (
                  <li key={idea.id} className="flex items-start justify-between gap-3 py-3.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded px-2 py-0.5 text-xs font-medium"
                          style={{
                            backgroundColor: isTech ? 'var(--status-info-soft)' : 'var(--accent-primary-soft)',
                            color: isTech ? 'var(--status-info)' : 'var(--accent-primary)',
                          }}
                        >
                          {isTech ? 'Công nghệ / Tool mới' : 'Ý tưởng tính năng'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                          <Lock size={16} strokeWidth={1.75} />
                          <span>{idea.unlockGate}</span>
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold text-[var(--fg-primary)]">{idea.title}</h3>
                      {idea.note && <p className="mt-1 text-xs text-[var(--fg-secondary)]">{idea.note}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeParkedIdea(idea.id)}
                      aria-label={`Xóa mục ${idea.title}`}
                      className="interactive-lift rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--status-blocked-soft)] hover:text-[var(--status-blocked)]"
                    >
                      <Trash2 size={16} strokeWidth={1.75} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
