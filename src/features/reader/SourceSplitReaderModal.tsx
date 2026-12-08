import { useEffect, useMemo, useState } from 'react';
import { Compass, ExternalLink, FileCode2, X } from 'lucide-react';
import type { SourceReadStatus } from '../../schemas/learning.schema';
import { getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { ScrapedMarkdownView } from './ScrapedMarkdownView';
import { SourceGuideColumn } from './SourceGuideColumn';

export function SourceSplitReaderModal() {
  const selectedSourceId = useLearningStore((s) => s.selectedSourceId);
  const snapshot = useLearningStore((s) => s.snapshot);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);
  const updateSourceProgress = useLearningStore((s) => s.updateSourceProgress);

  const [mobileTab, setMobileTab] = useState<'guide' | 'content'>('guide');

  const source = useMemo(() => {
    if (!selectedSourceId) return null;
    return getAllSources(snapshot).find((s) => s.id === selectedSourceId) ?? null;
  }, [selectedSourceId, snapshot]);

  useEffect(() => {
    if (!selectedSourceId) return;
    setMobileTab('guide');
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        openSourceReader(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openSourceReader, selectedSourceId]);

  if (!source) return null;

  const progress = snapshot.sourceProgress[source.id] ?? {
    sourceId: source.id,
    status: 'unread' as SourceReadStatus,
    personalNote: '',
    updatedAt: '',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Đóng trình đọc tài liệu"
        className="fixed inset-0 cursor-default border-0 p-0"
        style={{ backgroundColor: 'var(--bg-overlay)' }}
        onClick={() => openSourceReader(null)}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`Split-Reader: ${source.title}`}
        className="relative z-10 flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-soft)',
          color: 'var(--fg-primary)',
        }}
      >
        <header
          className="flex flex-wrap items-start justify-between gap-3 border-b px-5 py-3.5"
          style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-md px-2 py-0.5 text-xs font-semibold font-mono-code"
                style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
              >
                {source.provider}
              </span>
              <span className="text-xs font-mono-code" style={{ color: 'var(--fg-secondary)' }}>
                {source.priority}
              </span>
              <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
                {source.estimatedReadMinutes} phút đọc
              </span>
              {source.taskIds.map((tid) => (
                <span
                  key={tid}
                  className="rounded-md px-1.5 py-0.5 text-xs font-mono-code"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-secondary)' }}
                >
                  {tid}
                </span>
              ))}
            </div>
            <h2 className="text-lg font-semibold leading-snug font-display-editorial">
              {source.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-lift inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-primary)' }}
            >
              <ExternalLink size={16} strokeWidth={1.75} />
              <span>Trang gốc</span>
            </a>
            <button
              type="button"
              onClick={() => openSourceReader(null)}
              aria-label="Đóng trình đọc Split-Reader"
              className="interactive-lift inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-primary)' }}
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>
        </header>

        <div
          className="flex gap-2 border-b p-2 lg:hidden"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <button
            type="button"
            onClick={() => setMobileTab('guide')}
            className="interactive-lift inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: mobileTab === 'guide' ? 'var(--accent-primary)' : 'var(--bg-subtle)',
              color: mobileTab === 'guide' ? 'var(--fg-on-accent)' : 'var(--fg-secondary)',
            }}
          >
            <Compass size={16} strokeWidth={1.75} />
            <span>Bản đồ dẫn đường (VI)</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('content')}
            className="interactive-lift inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: mobileTab === 'content' ? 'var(--accent-primary)' : 'var(--bg-subtle)',
              color: mobileTab === 'content' ? 'var(--fg-on-accent)' : 'var(--fg-secondary)',
            }}
          >
            <FileCode2 size={16} strokeWidth={1.75} />
            <span>Nội dung & Code đã cào</span>
          </button>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-12">
          <SourceGuideColumn
            source={source}
            progress={progress}
            visibleOnMobile={mobileTab === 'guide'}
            onUpdateProgress={updateSourceProgress}
          />

          <div
            className={`${mobileTab === 'content' ? 'block' : 'hidden'} overflow-y-auto p-5 sm:p-7 lg:col-span-7 lg:block`}
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            <ScrapedMarkdownView markdown={source.scrapedMarkdown} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default SourceSplitReaderModal;
