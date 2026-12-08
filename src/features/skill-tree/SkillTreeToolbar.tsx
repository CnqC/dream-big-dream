import { Filter, List, Network } from 'lucide-react';
import type { BoardId, BoardSpec } from '../../schemas/learning.schema';

export type BoardFilter = 'ALL' | BoardId;
export type StatusFilter = 'all' | 'unstarted' | 'in_progress' | 'mastered' | 'p0_only';

const STATUS_FILTERS: ReadonlyArray<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'unstarted', label: 'Chưa học' },
  { id: 'in_progress', label: 'Đang học / Cần ôn' },
  { id: 'mastered', label: 'Đã làm chủ L3-L4' },
  { id: 'p0_only', label: 'Chỉ P0 bắt buộc' },
];

type SkillTreeToolbarProps = {
  boards: BoardSpec[];
  boardFilter: BoardFilter;
  statusFilter: StatusFilter;
  viewMode: 'graph' | 'list';
  visibleCount: number;
  masteredTotal: number;
  totalTasks: number;
  onSelectBoard: (filter: BoardFilter) => void;
  onSelectStatus: (filter: StatusFilter) => void;
  onToggleViewMode: () => void;
};

export function SkillTreeToolbar({
  boards,
  boardFilter,
  statusFilter,
  viewMode,
  visibleCount,
  masteredTotal,
  totalTasks,
  onSelectBoard,
  onSelectStatus,
  onToggleViewMode,
}: SkillTreeToolbarProps) {
  return (
    <div
      className="space-y-3 rounded-xl border p-3.5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-soft)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectBoard('ALL')}
            className="interactive-lift min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: boardFilter === 'ALL' ? 'var(--accent-primary)' : 'var(--bg-subtle)',
              color: boardFilter === 'ALL' ? 'var(--fg-on-accent)' : 'var(--fg-secondary)',
            }}
          >
            Tất cả 5 Boards
          </button>
          {boards.map((b) => {
            const active = boardFilter === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBoard(b.id)}
                className="interactive-lift min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold font-mono-code"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                  color: active ? 'var(--fg-on-accent)' : 'var(--fg-secondary)',
                }}
              >
                Board {b.number} ({b.versionTarget})
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleViewMode}
          aria-label={
            viewMode === 'graph'
              ? 'Chuyển sang Chế độ Danh sách Gọn'
              : 'Chuyển sang Chế độ Bản đồ Skill-Tree 2D'
          }
          className="interactive-lift inline-flex min-h-9 items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          {viewMode === 'graph' ? (
            <>
              <List size={16} strokeWidth={1.75} />
              <span>Danh sách gọn</span>
            </>
          ) : (
            <>
              <Network size={16} strokeWidth={1.75} />
              <span>Bản đồ 2D</span>
            </>
          )}
        </button>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 px-1.5 text-xs font-medium"
            style={{ color: 'var(--fg-muted)' }}
          >
            <Filter size={16} strokeWidth={1.75} />
            <span>Trạng thái:</span>
          </span>
          {STATUS_FILTERS.map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectStatus(f.id)}
                className="interactive-lift min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: active ? 'var(--fg-primary)' : 'var(--bg-subtle)',
                  color: active ? 'var(--bg-surface)' : 'var(--fg-secondary)',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono-code" style={{ color: 'var(--fg-muted)' }}>
          Hiển thị {visibleCount} task / {masteredTotal}/{totalTasks} đạt L3+
        </span>
      </div>
    </div>
  );
}
