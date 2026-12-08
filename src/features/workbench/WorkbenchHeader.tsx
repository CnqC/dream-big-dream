import { useMemo, useState } from 'react';
import { Check, Compass, GitBranch, Library, Lightbulb, Moon, Pencil, RefreshCw, Sun, Timer, X } from 'lucide-react';
import { BOARDS, TASKS } from '../../data/curriculum-data';
import { type ActiveView, useLearningStore } from '../../stores/useLearningStore';
import { BugTimeboxWidget } from './BugTimeboxWidget';
import { GitHubSyncModal } from './GitHubSyncModal';
import { ParkingLotDrawer } from './ParkingLotDrawer';

export interface WorkbenchHeaderProps {
  onOpenBugTimebox?: () => void;
  onOpenParkingLot?: () => void;
  onOpenGitHubSync?: () => void;
}

const VIEW_TABS: { id: ActiveView; label: string; Icon: typeof Compass }[] = [
  { id: 'cockpit', label: 'Buồng lái 24 Tuần', Icon: Compass },
  { id: 'skill-tree', label: 'Bản đồ Skill-Tree', Icon: GitBranch },
  { id: 'vault', label: 'Năng lực & Kho Source', Icon: Library },
];

export function WorkbenchHeader({
  onOpenBugTimebox,
  onOpenParkingLot,
  onOpenGitHubSync,
}: WorkbenchHeaderProps = {}) {
  const theme = useLearningStore((s) => s.theme);
  const setTheme = useLearningStore((s) => s.setTheme);
  const activeView = useLearningStore((s) => s.activeView);
  const setActiveView = useLearningStore((s) => s.setActiveView);
  const snapshot = useLearningStore((s) => s.snapshot);
  const syncStatus = useLearningStore((s) => s.syncStatus);
  const syncConfig = useLearningStore((s) => s.syncConfig);
  const setResumeBreadcrumb = useLearningStore((s) => s.setResumeBreadcrumb);

  const [showTimebox, setShowTimebox] = useState(false);
  const [showParking, setShowParking] = useState(false);
  const [showSync, setShowSync] = useState(false);
  const [editingBreadcrumb, setEditingBreadcrumb] = useState(false);
  const [breadcrumbDraft, setBreadcrumbDraft] = useState('');

  const masteredCount = useMemo(
    () => TASKS.filter((t) => (snapshot.taskProgress[t.id]?.masteryLevel ?? 0) >= 3).length,
    [snapshot.taskProgress],
  );

  const currentBoard = useMemo(
    () => BOARDS.find((b) => snapshot.currentWeek >= b.startWeek && snapshot.currentWeek <= b.endWeek) ?? BOARDS[0],
    [snapshot.currentWeek],
  );

  const syncBadgeLabel =
    syncStatus === 'syncing'
      ? 'Đang đồng bộ'
      : syncStatus === 'success'
        ? 'Đã đồng bộ'
        : syncStatus === 'error'
          ? 'Lỗi đồng bộ'
          : syncConfig.token.trim()
            ? 'Sẵn sàng Sync'
            : 'Lưu cục bộ';

  const commitBreadcrumb = () => {
    setResumeBreadcrumb(breadcrumbDraft.trim());
    setEditingBreadcrumb(false);
  };

  const toolBtnClass =
    'interactive-lift inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)]';

  return (
    <>
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display-editorial text-2xl font-semibold text-[var(--fg-primary)]">DreamBigDream</h1>
              <p className="text-sm text-[var(--fg-secondary)]">Bàn làm việc 24 tuần chuyển đổi sang AI Agent Engineer</p>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--fg-muted)]">
              <span className="font-mono-code font-medium text-[var(--status-mastered)] tabular-nums">
                {masteredCount}/{TASKS.length} Tasks đạt L3+
              </span>
              <span className="h-3 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
              <span className="font-mono-code text-[var(--fg-primary)] tabular-nums">
                Tuần hiện tại {String(snapshot.currentWeek).padStart(2, '0')}/24
              </span>
              <span className="h-3 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
              <span className="font-mono-code text-[var(--fg-secondary)]">
                {currentBoard ? `${currentBoard.id} (${currentBoard.versionTarget})` : 'BOARD-01'}
              </span>
            </div>
          </div>

          <nav aria-label="Chuyển góc nhìn chính" className="flex shrink-0 flex-wrap items-center gap-1 rounded-lg bg-[var(--bg-subtle)] p-1 xl:flex-nowrap">
            {VIEW_TABS.map(({ id, label, Icon }) => {
              const active = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveView(id)}
                  aria-current={active ? 'page' : undefined}
                  className="interactive-lift inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                    color: active ? 'var(--fg-primary)' : 'var(--fg-secondary)',
                    boxShadow: active ? 'var(--shadow-soft)' : 'none',
                  }}
                >
                  <Icon size={16} strokeWidth={1.75} />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => (onOpenBugTimebox ? onOpenBugTimebox() : setShowTimebox(true))} className={toolBtnClass}>
              <Timer size={16} strokeWidth={1.75} />
              <span className="tabular-nums">45p Bug</span>
            </button>

            <button type="button" onClick={() => (onOpenParkingLot ? onOpenParkingLot() : setShowParking(true))} className={toolBtnClass}>
              <Lightbulb size={16} strokeWidth={1.75} />
              <span>Bãi đỗ</span>
              <span className="font-mono-code rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)] tabular-nums">
                {snapshot.parkedIdeas.length}
              </span>
            </button>

            <button type="button" onClick={() => (onOpenGitHubSync ? onOpenGitHubSync() : setShowSync(true))} className={toolBtnClass}>
              <RefreshCw size={16} strokeWidth={1.75} />
              <span>{syncBadgeLabel}</span>
            </button>

            <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className={toolBtnClass}>
              {theme === 'light' ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
              <span>{theme === 'light' ? 'Giấy ấm (Ban ngày)' : 'Than chì (Ca đêm 21:15)'}</span>
            </button>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 lg:px-6">
            {editingBreadcrumb ? (
              <div className="flex w-full flex-wrap items-center gap-2">
                <label htmlFor="resume-breadcrumb-input" className="text-xs font-semibold text-[var(--accent-primary)]">
                  Bước mở máy 15 phút tiếp theo:
                </label>
                <input
                  id="resume-breadcrumb-input"
                  type="text"
                  value={breadcrumbDraft}
                  onChange={(e) => setBreadcrumbDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitBreadcrumb();
                    if (e.key === 'Escape') setEditingBreadcrumb(false);
                  }}
                  className="min-w-[240px] flex-1 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--fg-primary)]"
                />
                <button
                  type="button"
                  onClick={commitBreadcrumb}
                  className="interactive-lift inline-flex items-center gap-1 rounded bg-[var(--accent-primary)] px-2.5 py-1 text-xs font-medium text-[var(--fg-on-accent)]"
                >
                  <Check size={16} strokeWidth={1.75} />
                  <span>Lưu</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingBreadcrumb(false)}
                  aria-label="Hủy sửa bước tiếp theo"
                  className="interactive-lift inline-flex items-center rounded px-2 py-1 text-xs text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                >
                  <X size={16} strokeWidth={1.75} />
                </button>
              </div>
            ) : (
              <>
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--accent-primary)]">Bước mở máy 15 phút tiếp theo:</span>
                  <span className="truncate text-[var(--fg-primary)]">
                    {snapshot.resumeBreadcrumb || 'Chưa ghi chú điểm dừng. Hãy cập nhật trước khi đóng máy.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBreadcrumbDraft(snapshot.resumeBreadcrumb);
                    setEditingBreadcrumb(true);
                  }}
                  className="interactive-lift inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[var(--fg-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--fg-primary)]"
                >
                  <Pencil size={16} strokeWidth={1.75} />
                  <span>Sửa nhanh</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {!onOpenBugTimebox && <BugTimeboxWidget open={showTimebox} onClose={() => setShowTimebox(false)} />}
      {!onOpenParkingLot && <ParkingLotDrawer open={showParking} onClose={() => setShowParking(false)} />}
      {!onOpenGitHubSync && <GitHubSyncModal open={showSync} onClose={() => setShowSync(false)} />}
    </>
  );
}
