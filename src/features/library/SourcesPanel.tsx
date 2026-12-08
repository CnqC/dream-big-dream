import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import type { SourceReadStatus } from '../../schemas/learning.schema';
import { getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { READ_STATUS, shortSourceTitle, STAGE } from '../../ui/labels';
import { Button, Chip, readToRing, Row } from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

type SourceFilter = 'all' | SourceReadStatus;

const FILTER_CHIPS: ReadonlyArray<{ value: SourceFilter; label: string }> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'unread', label: READ_STATUS.unread },
  { value: 'skimmed', label: READ_STATUS.skimmed },
  { value: 'digested', label: READ_STATUS.digested },
];

export function SourcesPanel() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);
  const openOverlay = useUiSession((s) => s.openOverlay);

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<SourceFilter>('all');

  const allSources = getAllSources(snapshot);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredSources = allSources.filter((source) => {
    const status: SourceReadStatus =
      snapshot.sourceProgress[source.id]?.status ?? 'unread';
    if (statusFilter !== 'all' && status !== statusFilter) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = `${source.title} ${source.provider} ${source.guidedPointerVi}`.toLowerCase();
    return searchable.includes(normalizedQuery);
  });

  return (
    <>
      <div className="lib-top">
        <div className="search-wrap">
          <Search
            size={18}
            strokeWidth={1.75}
            className="search-ico"
            aria-hidden="true"
          />
          <input
            type="search"
            className="field"
            aria-label="Tìm tài liệu"
            placeholder="Tìm tài liệu"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button
          variant="primary"
          onClick={() => openOverlay({ kind: 'add-source' })}
        >
          <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>Thêm</span>
        </Button>
      </div>

      <div className="chips" role="group" aria-label="Lọc trạng thái đọc">
        {FILTER_CHIPS.map((chip) => (
          <Chip
            key={chip.value}
            pressed={statusFilter === chip.value}
            onClick={() => setStatusFilter(chip.value)}
          >
            {chip.label}
          </Chip>
        ))}
      </div>

      <div className="rows">
        {filteredSources.length === 0 ? (
          <p className="muted">Không có tài liệu khớp.</p>
        ) : (
          filteredSources.map((s) => {
            const status = snapshot.sourceProgress[s.id]?.status;
            return (
              <Row
                key={s.id}
                ring={readToRing(status)}
                title={shortSourceTitle(s.title)}
                subtitle={`${s.provider} · Chặng ${STAGE[s.boardId].n}`}
                right={
                  <span
                    className="mono muted"
                    style={{ fontSize: 'var(--t-xs)' }}
                  >
                    {s.estimatedReadMinutes}′
                  </span>
                }
                onClick={() => openSourceReader(s.id)}
              />
            );
          })
        )}
      </div>
    </>
  );
}

export default SourcesPanel;
