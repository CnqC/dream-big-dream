import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { Cloud } from 'lucide-react';
import { useLearningStore } from '../../stores/useLearningStore';
import {
  Accordion,
  Button,
  type RingState,
  Sheet,
  showToast,
  StatusRing,
} from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

export interface SyncPopoverProps {
  open?: boolean;
  onClose?: () => void;
}

const subBtnStyle = { flex: 1, height: '40px', padding: '0 var(--s-3)' } as const;

export function SyncPopover({ open: openProp, onClose: onCloseProp }: SyncPopoverProps = {}) {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const lastSyncedAt = useUiSession((s) => s.lastSyncedSnapshotAt);
  const markSnapshotSynced = useUiSession((s) => s.markSnapshotSynced);

  const snapshot = useLearningStore((s) => s.snapshot);
  const syncConfig = useLearningStore((s) => s.syncConfig);
  const syncStatus = useLearningStore((s) => s.syncStatus);
  const syncMessage = useLearningStore((s) => s.syncMessage);
  const setSyncConfig = useLearningStore((s) => s.setSyncConfig);
  const syncWithGitHub = useLearningStore((s) => s.syncWithGitHub);
  const exportSnapshotJson = useLearningStore((s) => s.exportSnapshotJson);
  const importSnapshotJson = useLearningStore((s) => s.importSnapshotJson);

  const [repoSlug, setRepoSlug] = useState(`${syncConfig.owner}/${syncConfig.repo}`);
  const [branchInput, setBranchInput] = useState(syncConfig.branch);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setRepoSlug(`${syncConfig.owner}/${syncConfig.repo}`);
  }, [syncConfig.owner, syncConfig.repo]);

  useEffect(() => {
    setBranchInput(syncConfig.branch);
  }, [syncConfig.branch]);

  const open = openProp ?? overlay?.kind === 'sync';
  const handleClose = onCloseProp ?? closeOverlay;
  const isSyncing = syncStatus === 'syncing';
  const hasToken = syncConfig.token.trim().length > 0;
  const hasUnsynced = lastSyncedAt
    ? lastSyncedAt !== snapshot.updatedAt
    : !hasToken && syncStatus !== 'success';

  let ringState: RingState = 'ok';
  let statusTitle = 'Đã đồng bộ';
  if (isSyncing) {
    ringState = 'doing';
    statusTitle = 'Đang đồng bộ…';
  } else if (syncStatus === 'error') {
    ringState = 'empty';
    statusTitle = 'Đồng bộ lỗi';
  } else if (hasUnsynced) {
    ringState = 'doing';
    statusTitle = 'Có thay đổi chưa đẩy';
  }

  const runSync = async (mode: 'both' | 'pull' | 'push') => {
    await syncWithGitHub(mode);
    const latest = useLearningStore.getState();
    if (latest.syncStatus === 'success') {
      markSnapshotSynced(latest.snapshot.updatedAt);
      showToast('Đã đồng bộ');
    } else {
      showToast('Đồng bộ lỗi · thử lại');
    }
  };

  const handleSlugChange = (value: string) => {
    setRepoSlug(value);
    const idx = value.indexOf('/');
    if (idx <= 0) return;
    const owner = value.slice(0, idx).trim();
    const repo = value.slice(idx + 1).trim();
    if (owner && repo) setSyncConfig({ owner, repo });
  };

  const handleExport = () => {
    const blob = new Blob([exportSnapshotJson()], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dream-big-dream-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Đã xuất dữ liệu');
  };

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      importSnapshotJson(await file.text(), 'merge');
      showToast('Đã nhập dữ liệu');
    } catch {
      showToast('File JSON không hợp lệ');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <Sheet open={open} onClose={handleClose} variant="pop" title="Đồng bộ" ariaLabel="Đồng bộ" bodyClassName="gap3">
      <div className="row" style={{ borderBottom: 0, padding: 0, minHeight: '44px' }}>
        <StatusRing state={ringState} />
        <span className="rt">
          {statusTitle}
          <small>Laptop ↔ PC nhà ↔ Mentor</small>
        </span>
      </div>

      {syncStatus === 'error' && syncMessage && (
        <p style={{ color: 'var(--stuck)', fontSize: 'var(--t-xs)', marginBottom: 0 }}>{syncMessage}</p>
      )}

      <Button variant="primary" block disabled={isSyncing} onClick={() => void runSync('both')}>
        <Cloud size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>Đồng bộ ngay</span>
      </Button>

      <div>
        <Accordion title="Cài đặt GitHub">
          <div className="gap3">
            <input
              type="text"
              className="field mono"
              aria-label="Kho GitHub owner/repo"
              placeholder="owner/repo"
              value={repoSlug}
              onChange={(e) => handleSlugChange(e.target.value)}
              onBlur={() => setRepoSlug(`${syncConfig.owner}/${syncConfig.repo}`)}
            />
            <input
              type="text"
              className="field mono"
              aria-label="Nhánh GitHub"
              placeholder="branch"
              value={branchInput}
              onChange={(e) => {
                setBranchInput(e.target.value);
                if (e.target.value.trim()) setSyncConfig({ branch: e.target.value.trim() });
              }}
              onBlur={() => setBranchInput(syncConfig.branch)}
            />
            <input
              type="password"
              autoComplete="off"
              className="field mono"
              aria-label="Token GitHub"
              placeholder="Token (chỉ lưu máy này)"
              value={syncConfig.token}
              onChange={(e) => setSyncConfig({ token: e.target.value })}
            />
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--s-2)', minHeight: '36px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={syncConfig.autoSync}
                onChange={(e) => setSyncConfig({ autoSync: e.target.checked })}
                style={{ accentColor: 'var(--accent)' }}
              />
              <span>Tự đồng bộ</span>
            </label>
            <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
              <Button variant="secondary" style={subBtnStyle} disabled={isSyncing} onClick={() => void runSync('pull')}>
                Kéo về
              </Button>
              <Button variant="secondary" style={subBtnStyle} disabled={isSyncing} onClick={() => void runSync('push')}>
                Đẩy lên
              </Button>
            </div>
          </div>
        </Accordion>

        <Accordion title="Sao lưu file">
          <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
            <Button variant="secondary" style={subBtnStyle} onClick={handleExport}>
              Xuất JSON
            </Button>
            <Button variant="secondary" style={subBtnStyle} onClick={() => fileInputRef.current?.click()}>
              Nhập JSON
            </Button>
            <input ref={fileInputRef} type="file" accept="application/json" hidden onChange={(e) => void handleImport(e)} />
          </div>
        </Accordion>
      </div>
    </Sheet>
  );
}

export default SyncPopover;
