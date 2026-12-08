import { ArrowRight, BookMarked, CheckCircle2, Compass, EyeOff } from 'lucide-react';
import type {
  CuratedSource,
  SourceProgressRecord,
  SourceReadStatus,
} from '../../schemas/learning.schema';

const READ_STATUS_OPTIONS: ReadonlyArray<{ status: SourceReadStatus; label: string }> = [
  { status: 'unread', label: 'Chưa đọc' },
  { status: 'skimmed', label: 'Đã đọc lướt' },
  { status: 'digested', label: 'Đã nắm chắc' },
];

type SourceGuideColumnProps = {
  source: CuratedSource;
  progress: SourceProgressRecord;
  visibleOnMobile: boolean;
  onUpdateProgress: (sourceId: string, patch: Partial<SourceProgressRecord>) => void;
};

export function SourceGuideColumn({
  source,
  progress,
  visibleOnMobile,
  onUpdateProgress,
}: SourceGuideColumnProps) {
  return (
    <div
      className={`${visibleOnMobile ? 'block' : 'hidden'} space-y-4 overflow-y-auto p-5 lg:col-span-5 lg:block lg:border-r`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="space-y-1.5">
        <p className="text-xs font-medium" style={{ color: 'var(--fg-secondary)' }}>
          Đánh dấu trạng thái đọc
        </p>
        <div className="flex flex-wrap gap-1.5">
          {READ_STATUS_OPTIONS.map((opt) => {
            const active = progress.status === opt.status;
            return (
              <button
                key={opt.status}
                type="button"
                onClick={() => onUpdateProgress(source.id, { status: opt.status })}
                className="interactive-lift inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: active
                    ? opt.status === 'digested'
                      ? 'var(--status-mastered)'
                      : 'var(--accent-primary)'
                    : 'var(--bg-subtle)',
                  color: active ? 'var(--fg-on-accent)' : 'var(--fg-secondary)',
                }}
              >
                {opt.status === 'digested' && <BookMarked size={16} strokeWidth={1.75} />}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5 rounded-xl p-3.5" style={{ backgroundColor: 'var(--accent-primary-soft)' }}>
        <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
          <Compass size={16} strokeWidth={1.75} />
          <span>Mục cần đọc tập trung</span>
        </div>
        <p className="text-sm leading-relaxed">{source.guidedPointerVi}</p>
      </div>

      <div className="space-y-1.5 rounded-xl p-3.5" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--fg-secondary)' }}>
          <EyeOff size={16} strokeWidth={1.75} />
          <span>Phần râu ria nên bỏ qua lúc này</span>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
          {source.skipNoteVi}
        </p>
      </div>

      {source.coreTakeawaysVi.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold font-display-editorial">Các đúc kết bản chất</h3>
          <ul className="space-y-1.5">
            {source.coreTakeawaysVi.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm leading-relaxed"
                style={{ color: 'var(--fg-secondary)' }}
              >
                <span className="mt-0.5 shrink-0" style={{ color: 'var(--status-mastered)' }}>
                  <CheckCircle2 size={16} strokeWidth={1.75} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {source.glossary.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold font-display-editorial">Từ điển Thuật ngữ Song ngữ</h3>
          <div>
            {source.glossary.map((pair, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center gap-2 border-b py-2 text-xs last:border-b-0"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span className="font-semibold font-mono-code" style={{ color: 'var(--accent-primary)' }}>
                  {pair.term}
                </span>
                <span style={{ color: 'var(--fg-muted)' }}>
                  <ArrowRight size={16} strokeWidth={1.75} />
                </span>
                <span className="leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                  {pair.meaningVi}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <label className="block space-y-1.5 pt-1">
        <span className="text-xs font-semibold" style={{ color: 'var(--fg-primary)' }}>
          Ghi chú cá nhân của tôi cho nguồn này
        </span>
        <textarea
          rows={3}
          value={progress.personalNote}
          onChange={(e) => onUpdateProgress(source.id, { personalNote: e.target.value })}
          placeholder="Tóm tắt ý áp dụng được ngay vào repo Personal Workforce..."
          className="w-full rounded-xl border p-3 text-sm leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--fg-primary)',
          }}
        />
      </label>
    </div>
  );
}
