import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import type {
  SourceProgressRecord,
  SourceReadStatus,
} from '../../schemas/learning.schema';
import { getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { READ_STATUS, shortSourceTitle } from '../../ui/labels';
import {
  IconButton,
  Segmented,
  type SegmentedOption,
  Sheet,
  showToast,
} from '../../ui/primitives';
import { ScrapedMarkdownView } from './ScrapedMarkdownView';
import { SourceGuideColumn } from './SourceGuideColumn';

type MobileReaderTab = 'guide' | 'doc';

const STATUS_OPTIONS: ReadonlyArray<SegmentedOption<SourceReadStatus>> = [
  { value: 'unread', label: READ_STATUS.unread },
  { value: 'skimmed', label: READ_STATUS.skimmed },
  { value: 'digested', label: READ_STATUS.digested },
];

const MOBILE_TAB_OPTIONS: ReadonlyArray<SegmentedOption<MobileReaderTab>> = [
  { value: 'guide', label: 'Hướng dẫn' },
  { value: 'doc', label: 'Bài gốc' },
];

export function SourceSplitReaderModal() {
  const selectedSourceId = useLearningStore((s) => s.selectedSourceId);
  const snapshot = useLearningStore((s) => s.snapshot);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);
  const updateSourceProgress = useLearningStore((s) => s.updateSourceProgress);

  const [mobileTab, setMobileTab] = useState<MobileReaderTab>('guide');

  const source = useMemo(() => {
    if (!selectedSourceId) return null;
    return getAllSources(snapshot).find((s) => s.id === selectedSourceId) ?? null;
  }, [selectedSourceId, snapshot]);

  useEffect(() => {
    if (selectedSourceId) {
      setMobileTab('guide');
    }
  }, [selectedSourceId]);

  const progress: SourceProgressRecord = source
    ? (snapshot.sourceProgress[source.id] ?? {
        sourceId: source.id,
        status: 'unread',
        personalNote: '',
        updatedAt: '',
      })
    : {
        sourceId: '',
        status: 'unread',
        personalNote: '',
        updatedAt: '',
      };

  const status = progress.status;

  const handleStatusChange = (next: SourceReadStatus) => {
    if (!source) return;
    updateSourceProgress(source.id, { status: next });
    showToast(READ_STATUS[next]);
    if (next === 'digested') {
      openSourceReader(null);
    }
  };

  return (
    <Sheet
      open={Boolean(source)}
      onClose={() => openSourceReader(null)}
      variant="full"
      ariaLabel="Đọc tài liệu"
      hideCloseButton
      rawBody
      headerLeft={
        <IconButton
          aria-label="Quay lại"
          onClick={() => openSourceReader(null)}
        >
          <ChevronLeft size={20} strokeWidth={1.75} />
        </IconButton>
      }
      title={
        source ? (
          <>
            {shortSourceTitle(source.title)}{' '}
            <span
              className="mono muted"
              style={{ fontWeight: 400, fontSize: 'var(--t-xs)' }}
            >
              {source.estimatedReadMinutes}′
            </span>
          </>
        ) : null
      }
      headerRight={
        <Segmented
          ariaLabel="Trạng thái đọc"
          value={status}
          options={STATUS_OPTIONS}
          onChange={(next) => handleStatusChange(next)}
        />
      }
    >
      {source && (
        <>
          <div className="rtabs">
            <Segmented
              ariaLabel="Chế độ xem"
              value={mobileTab}
              onChange={setMobileTab}
              options={MOBILE_TAB_OPTIONS}
            />
          </div>

          <div className="reader-grid" data-tab={mobileTab}>
            <SourceGuideColumn
              key={source.id}
              source={source}
              progress={progress}
              onUpdateNote={(personalNote) =>
                updateSourceProgress(source.id, { personalNote })
              }
              onMarkDigestedAndClose={() => handleStatusChange('digested')}
            />

            <article className="reader-doc">
              <ScrapedMarkdownView markdown={source.scrapedMarkdown} />
            </article>
          </div>
        </>
      )}
    </Sheet>
  );
}

export default SourceSplitReaderModal;
