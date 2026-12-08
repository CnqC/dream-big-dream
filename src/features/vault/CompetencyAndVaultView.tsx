import { useMemo, useState } from 'react';
import { Award, BookOpen, CheckSquare, Plus, RotateCcw, Search, Square } from 'lucide-react';
import { BOARDS, COMPETENCIES, READINESS_ITEMS, TASKS } from '../../data/curriculum-data';
import type { BoardId, SourceReadStatus } from '../../schemas/learning.schema';
import { computeCompetencyLevel, getAllSources, useLearningStore } from '../../stores/useLearningStore';
import { AddSourceModal } from './AddSourceModal';

type VaultSection = 'sources' | 'competencies';
type StatusFilter = 'all' | SourceReadStatus;

const LEVEL_STEPS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4];
const STATUS_LABELS: Record<SourceReadStatus, string> = {
  unread: 'Chưa đọc',
  skimmed: 'Đã đọc lướt',
  digested: 'Đã nắm chắc',
};

export function CompetencyAndVaultView() {
  const snapshot = useLearningStore((s) => s.snapshot);
  const openSourceReader = useLearningStore((s) => s.openSourceReader);
  const updateSourceProgress = useLearningStore((s) => s.updateSourceProgress);
  const setCompetencyOverride = useLearningStore((s) => s.setCompetencyOverride);
  const toggleReadinessCheck = useLearningStore((s) => s.toggleReadinessCheck);

  const [section, setSection] = useState<VaultSection>('sources');
  const [query, setQuery] = useState('');
  const [boardFilter, setBoardFilter] = useState<'ALL' | BoardId>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const allSources = useMemo(() => getAllSources(snapshot), [snapshot]);

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allSources.filter((src) => {
      if (boardFilter !== 'ALL' && src.boardId !== boardFilter) return false;
      const status = snapshot.sourceProgress[src.id]?.status ?? 'unread';
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (!q) return true;
      return (
        src.title.toLowerCase().includes(q) ||
        src.provider.toLowerCase().includes(q) ||
        src.guidedPointerVi.toLowerCase().includes(q) ||
        src.taskIds.some((id) => id.toLowerCase().includes(q))
      );
    });
  }, [allSources, boardFilter, statusFilter, query, snapshot.sourceProgress]);

  const readinessDoneCount = useMemo(
    () => READINESS_ITEMS.filter((item) => Boolean(snapshot.readinessChecks[item.id])).length,
    [snapshot.readinessChecks],
  );

  const filterSelectCls = 'w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--fg-primary)]';

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 lg:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSection('sources')}
            className="interactive-lift inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold"
            style={{ backgroundColor: section === 'sources' ? 'var(--accent-primary)' : 'var(--bg-subtle)', color: section === 'sources' ? 'var(--fg-on-accent)' : 'var(--fg-primary)' }}
          >
            <BookOpen size={16} strokeWidth={1.75} />
            <span className="tabular-nums">Kho Nguồn Tài Liệu Đã Cào ({allSources.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('competencies')}
            className="interactive-lift inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold"
            style={{ backgroundColor: section === 'competencies' ? 'var(--accent-primary)' : 'var(--bg-subtle)', color: section === 'competencies' ? 'var(--fg-on-accent)' : 'var(--fg-primary)' }}
          >
            <Award size={16} strokeWidth={1.75} />
            <span className="tabular-nums">Ma Trận 12 Năng Lực &amp; Checklist TP.HCM ({readinessDoneCount}/{READINESS_ITEMS.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="interactive-lift inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]"
        >
          <Plus size={16} strokeWidth={1.75} />
          <span>+ Cào / Thêm Nguồn Mới</span>
        </button>
      </div>

      {section === 'sources' ? (
        <section className="space-y-4">
          <div className="grid gap-3 border-b border-[var(--border-subtle)] pb-4 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search size={16} strokeWidth={1.75} className="pointer-events-none absolute top-2.5 left-3 text-[var(--fg-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Tìm kiếm từ khóa nguồn tài liệu"
                placeholder="Tìm theo tên tài liệu, nhà cung cấp, mã Task (B3-T02)..."
                className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pr-3 pl-9 text-sm text-[var(--fg-primary)]"
              />
            </div>
            <div className="md:col-span-4">
              <select value={boardFilter} onChange={(e) => setBoardFilter(e.target.value as 'ALL' | BoardId)} aria-label="Lọc nguồn theo Board" className={filterSelectCls}>
                <option value="ALL">Tất cả 5 Boards (BOARD-01 đến BOARD-05)</option>
                {BOARDS.map((b) => <option key={b.id} value={b.id}>{b.id} ({b.versionTarget}) — {b.title}</option>)}
              </select>
            </div>
            <div className="md:col-span-3">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StatusFilter)} aria-label="Lọc theo trạng thái đọc" className={filterSelectCls}>
                <option value="all">Tất cả trạng thái đọc</option>
                <option value="unread">Chưa đọc</option>
                <option value="skimmed">Đã đọc lướt</option>
                <option value="digested">Đã nắm chắc</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {filteredSources.map((src) => {
              const status = snapshot.sourceProgress[src.id]?.status ?? 'unread';
              return (
                <div key={src.id} className="flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono-code rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-semibold text-[var(--fg-primary)]">{src.boardId}</span>
                      <span className="font-mono-code text-[var(--accent-primary)]">{src.taskIds.join(', ') || 'Tài liệu bổ trợ'}</span>
                      <span className="text-[var(--fg-muted)]">{src.provider}</span>
                      <span className="font-mono-code text-[var(--fg-muted)] tabular-nums">{src.estimatedReadMinutes} phút</span>
                      {src.isCustom && <span className="rounded bg-[var(--status-info-soft)] px-2 py-0.5 font-medium text-[var(--status-info)]">Đã cào bổ sung</span>}
                    </div>
                    <h3 className="text-base font-semibold text-[var(--fg-primary)]">{src.title}</h3>
                    <p className="reading-measure text-xs text-[var(--fg-secondary)]">{src.guidedPointerVi}</p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <select
                      value={status}
                      aria-label={`Trạng thái đọc của ${src.title}`}
                      onChange={(e) => updateSourceProgress(src.id, { status: e.target.value as SourceReadStatus })}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg-primary)]"
                    >
                      {(['unread', 'skimmed', 'digested'] as SourceReadStatus[]).map((st) => <option key={st} value={st}>{STATUS_LABELS[st]}</option>)}
                    </select>
                    <button
                      type="button"
                      onClick={() => openSourceReader(src.id)}
                      className="interactive-lift inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)]"
                    >
                      <BookOpen size={16} strokeWidth={1.75} />
                      <span>Đọc Split-Reader</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="font-display-editorial text-2xl font-semibold text-[var(--fg-primary)]">Ma Trận 12 Năng Lực Kỹ Sư AI Agent (Thang 0.0 – 4.0)</h2>
            <div className="divide-y divide-[var(--border-subtle)]">
              {COMPETENCIES.map((comp) => {
                const current = computeCompetencyLevel(comp.id, snapshot, TASKS, COMPETENCIES);
                const hasOverride = snapshot.competencyOverrides[comp.id] !== undefined;
                return (
                  <div key={comp.id} className="space-y-2 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-[var(--fg-primary)]">{comp.name}</h3>
                        <p className="text-xs text-[var(--fg-secondary)]">Bằng chứng bắt buộc: {comp.evidenceRequired}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono-code text-[var(--fg-muted)] tabular-nums">Xuất phát {comp.baselineLevel.toFixed(1)}</span>
                        <span className="font-mono-code font-semibold text-[var(--status-mastered)] tabular-nums">Hiện tại {current.toFixed(1)}</span>
                        <span className="font-mono-code text-[var(--accent-primary)] tabular-nums">Mục tiêu {comp.targetLevel.toFixed(1)}</span>
                        <select
                          aria-label={`Tinh chỉnh mức năng lực ${comp.name}`}
                          value={hasOverride ? String(current) : 'auto'}
                          onChange={(e) => setCompetencyOverride(comp.id, e.target.value === 'auto' ? null : Number(e.target.value))}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs text-[var(--fg-primary)] tabular-nums"
                        >
                          <option value="auto">Tự động theo Task</option>
                          {LEVEL_STEPS.map((lv) => <option key={lv} value={String(lv)}>Tự đánh giá: {lv.toFixed(1)} / 4.0</option>)}
                        </select>
                        {hasOverride && (
                          <button type="button" onClick={() => setCompetencyOverride(comp.id, null)} aria-label={`Đặt lại tự động cho ${comp.name}`} className="interactive-lift text-[var(--fg-muted)] hover:text-[var(--fg-primary)]">
                            <RotateCcw size={16} strokeWidth={1.75} />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--status-mastered)]" style={{ width: `${(current / 4) * 100}%` }} />
                      <div className="absolute inset-y-0 w-0.5 bg-[var(--fg-muted)]" style={{ left: `${(comp.baselineLevel / 4) * 100}%` }} title="Điểm xuất phát" />
                      <div className="absolute inset-y-0 w-0.5 bg-[var(--accent-primary)]" style={{ left: `${(comp.targetLevel / 4) * 100}%` }} title="Mục tiêu 6 tháng" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
            <h2 className="font-display-editorial text-2xl font-semibold text-[var(--fg-primary)]">Checklist Sẵn Sàng Ứng Tuyển TP.HCM ({readinessDoneCount}/{READINESS_ITEMS.length})</h2>
            <div className="grid gap-x-8 divide-y divide-[var(--border-subtle)] md:grid-cols-2">
              {READINESS_ITEMS.map((item) => {
                const checked = Boolean(snapshot.readinessChecks[item.id]);
                return (
                  <button key={item.id} type="button" onClick={() => toggleReadinessCheck(item.id)} className="flex items-start gap-3 py-3 text-left">
                    <span className="mt-0.5 shrink-0 text-[var(--accent-primary)]">{checked ? <CheckSquare size={16} strokeWidth={1.75} /> : <Square size={16} strokeWidth={1.75} />}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-[var(--fg-primary)]">{item.label}</span>
                      <span className="block text-xs text-[var(--fg-secondary)]">[{item.category === 'technical' ? 'Kỹ thuật' : 'Portfolio'}] {item.detail}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      <AddSourceModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
}
