import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, Check, Download, KeyRound, RefreshCw, Upload, X } from 'lucide-react';
import { useLearningStore } from '../../stores/useLearningStore';

export interface GitHubSyncModalProps {
  open?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export function GitHubSyncModal({ open, isOpen, onClose }: GitHubSyncModalProps) {
  const visible = open ?? isOpen ?? true;
  const syncConfig = useLearningStore((s) => s.syncConfig);
  const syncStatus = useLearningStore((s) => s.syncStatus);
  const syncMessage = useLearningStore((s) => s.syncMessage);
  const setSyncConfig = useLearningStore((s) => s.setSyncConfig);
  const syncWithGitHub = useLearningStore((s) => s.syncWithGitHub);
  const exportSnapshotJson = useLearningStore((s) => s.exportSnapshotJson);
  const importSnapshotJson = useLearningStore((s) => s.importSnapshotJson);

  const [localNotice, setLocalNotice] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!visible || !onClose) return undefined;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onClose]);

  if (!visible) return null;

  const isSyncing = syncStatus === 'syncing';
  const statusFeedback = syncMessage || localNotice;
  const monoInput = 'font-mono-code w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--fg-primary)]';
  const secondaryBtn = 'interactive-lift inline-flex items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-60';

  const handleExportJson = () => {
    const raw = exportSnapshotJson();
    const blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `dream-big-dream-backup-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setLocalNotice(`Đã tải xuống bản sao lưu JSON ngày ${dateStamp}.`);
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      importSnapshotJson(await file.text(), 'merge');
      setLocalNotice(`Đã hợp nhất dữ liệu từ file ${file.name} an toàn.`);
    } catch {
      setLocalNotice('File JSON không hợp lệ hoặc sai cấu trúc snapshot.');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="github-sync-heading" className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <h2 id="github-sync-heading" className="font-display-editorial text-xl font-semibold text-[var(--fg-primary)]">Đồng bộ GitHub 2 Chiều (Laptop &amp; PC Nhà)</h2>
            <p className="mt-0.5 text-sm text-[var(--fg-secondary)]">Hợp nhất theo mốc thời gian từng Task, Source và Phản biện tuần để không ghi đè dữ liệu giữa hai máy.</p>
          </div>
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Đóng cấu hình đồng bộ GitHub" className="interactive-lift rounded-md p-1.5 text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]">
              <X size={16} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="space-y-4 px-6 py-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="gh-owner" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">GitHub Owner</label>
              <input id="gh-owner" type="text" value={syncConfig.owner} onChange={(e) => setSyncConfig({ owner: e.target.value })} className={monoInput} />
            </div>
            <div>
              <label htmlFor="gh-repo" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Repository</label>
              <input id="gh-repo" type="text" value={syncConfig.repo} onChange={(e) => setSyncConfig({ repo: e.target.value })} className={monoInput} />
            </div>
            <div>
              <label htmlFor="gh-branch" className="mb-1 block text-xs font-medium text-[var(--fg-secondary)]">Branch</label>
              <input id="gh-branch" type="text" value={syncConfig.branch} onChange={(e) => setSyncConfig({ branch: e.target.value })} className={monoInput} />
            </div>
          </div>

          <div>
            <label htmlFor="gh-token" className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--fg-secondary)]">
              <KeyRound size={16} strokeWidth={1.75} />
              <span>GitHub Fine-Grained Personal Access Token (Chỉ lưu trên trình duyệt máy này)</span>
            </label>
            <input
              id="gh-token"
              type="password"
              autoComplete="off"
              value={syncConfig.token}
              onChange={(e) => setSyncConfig({ token: e.target.value })}
              placeholder="github_pat_... (Quyền Contents: Read/Write và Actions: Write)"
              className={monoInput}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--fg-primary)]">
            <input type="checkbox" checked={syncConfig.autoSync} onChange={(e) => setSyncConfig({ autoSync: e.target.checked })} className="h-4 w-4 accent-[var(--accent-primary)]" />
            <span>Tự động đồng bộ nền sau 2.5 giây mỗi khi cập nhật tiến độ</span>
          </label>

          {statusFeedback && (
            <div
              className="flex items-center gap-2 rounded-md px-3.5 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: syncStatus === 'error' ? 'var(--status-blocked-soft)' : 'var(--status-mastered-soft)',
                color: syncStatus === 'error' ? 'var(--status-blocked)' : 'var(--status-mastered)',
              }}
            >
              <Check size={16} strokeWidth={1.75} />
              <span>{statusFeedback}</span>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={isSyncing}
              onClick={() => void syncWithGitHub('both')}
              className="interactive-lift inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-[var(--fg-on-accent)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-60"
            >
              <RefreshCw size={16} strokeWidth={1.75} />
              <span>Đồng bộ 2 chiều ngay (Merge Laptop &amp; PC)</span>
            </button>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button type="button" disabled={isSyncing} onClick={() => void syncWithGitHub('pull')} className={secondaryBtn}>
                <ArrowDownToLine size={16} strokeWidth={1.75} />
                <span>Kéo từ GitHub về</span>
              </button>
              <button type="button" disabled={isSyncing} onClick={() => void syncWithGitHub('push')} className={secondaryBtn}>
                <ArrowUpFromLine size={16} strokeWidth={1.75} />
                <span>Đẩy lên GitHub</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-[var(--fg-primary)]">Sao lưu &amp; Khôi phục file JSON thủ công</h3>
              <p className="text-xs text-[var(--fg-secondary)]">Chuyển dữ liệu an toàn 100% ngay cả khi chưa tạo GitHub Token.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={handleExportJson} className="interactive-lift inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-canvas)]">
                <Download size={16} strokeWidth={1.75} />
                <span>Export JSON</span>
              </button>
              <button type="button" onClick={() => fileInputRef.current?.click()} className="interactive-lift inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-canvas)]">
                <Upload size={16} strokeWidth={1.75} />
                <span>Import JSON</span>
              </button>
              <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={(e) => void handleImportFile(e)} className="hidden" aria-label="Chọn file JSON khôi phục tiến độ" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
