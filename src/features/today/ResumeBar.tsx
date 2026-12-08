import { Undo2, X } from 'lucide-react';
import { useLearningStore } from '../../stores/useLearningStore';

export function ResumeBar() {
  const breadcrumb = useLearningStore((s) => s.snapshot.resumeBreadcrumb);
  const setResumeBreadcrumb = useLearningStore((s) => s.setResumeBreadcrumb);

  const trimmed = breadcrumb.trim();
  if (!trimmed) return null;

  return (
    <div className="resume">
      <Undo2 size={20} strokeWidth={1.75} aria-hidden="true" style={{ flex: 'none' }} />
      <span style={{ minWidth: 0, overflowWrap: 'break-word' }}>
        Tiếp tục: <b>{trimmed}</b>
      </span>
      <button
        type="button"
        className="resume-close"
        aria-label="Ẩn"
        onClick={() => setResumeBreadcrumb('')}
      >
        <X size={16} strokeWidth={1.75} />
      </button>
    </div>
  );
}
