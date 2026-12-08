import { Check, Eye, SkipForward } from 'lucide-react';
import type {
  CuratedSource,
  SourceProgressRecord,
} from '../../schemas/learning.schema';
import { Accordion, Button } from '../../ui/primitives';

export interface SourceGuideColumnProps {
  source: CuratedSource;
  progress: SourceProgressRecord;
  onUpdateNote: (personalNote: string) => void;
  onMarkDigestedAndClose: () => void;
}

export function SourceGuideColumn({
  source,
  progress,
  onUpdateNote,
  onMarkDigestedAndClose,
}: SourceGuideColumnProps) {
  const safeExternalUrl = /^https?:\/\//i.test(source.url) ? source.url : null;

  return (
    <aside className="reader-guide gap3">
      <div className="gcard">
        <div className="gcard-head">
          <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>Đọc</span>
        </div>
        <div>{source.guidedPointerVi}</div>
      </div>

      <div className="gcard skip">
        <div className="gcard-head">
          <SkipForward size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>Bỏ qua</span>
        </div>
        <div>{source.skipNoteVi}</div>
      </div>

      <div>
        <Accordion
          title="Ý chính"
          count={source.coreTakeawaysVi.length}
          defaultOpen
        >
          <ol style={{ listStyleType: 'decimal' }}>
            {source.coreTakeawaysVi.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ol>
        </Accordion>

        <Accordion title="Từ điển" count={source.glossary.length}>
          {source.glossary.map((g, idx) => (
            <p
              key={idx}
              style={{
                margin:
                  idx === source.glossary.length - 1 ? 0 : '0 0 var(--s-2)',
              }}
            >
              <b
                className="mono"
                style={{ color: 'var(--fg)', fontWeight: 600 }}
              >
                {g.term}
              </b>{' '}
              — {g.meaningVi}
            </p>
          ))}
        </Accordion>

        <Accordion title="Ghi chú của mình">
          <div className="gap3">
            <textarea
              className="field"
              aria-label="Ghi chú của mình"
              placeholder="Ghi ngắn…"
              value={progress.personalNote}
              onChange={(e) => onUpdateNote(e.target.value)}
            />
            {safeExternalUrl && (
              <div>
                <a
                  href={safeExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  Mở trang gốc
                </a>
              </div>
            )}
          </div>
        </Accordion>
      </div>

      <Button variant="primary" block onClick={onMarkDigestedAndClose}>
        <Check size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>Đã nắm</span>
      </Button>
    </aside>
  );
}
