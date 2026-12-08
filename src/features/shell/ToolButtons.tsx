import { Cloud, Lightbulb, Moon, Sun, Timer } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLearningStore } from '../../stores/useLearningStore';
import { IconButton, showToast } from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

function formatElapsed(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ToolButtons() {
  const theme = useLearningStore((s) => s.theme);
  const setTheme = useLearningStore((s) => s.setTheme);
  const syncStatus = useLearningStore((s) => s.syncStatus);
  const syncConfig = useLearningStore((s) => s.syncConfig);
  const snapshotUpdatedAt = useLearningStore((s) => s.snapshot.updatedAt);

  const overlay = useUiSession((s) => s.overlay);
  const openOverlay = useUiSession((s) => s.openOverlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const bugStartMs = useUiSession((s) => s.bugStartMs);
  const lastSyncedSnapshotAt = useUiSession((s) => s.lastSyncedSnapshotAt);
  const markSnapshotSynced = useUiSession((s) => s.markSnapshotSynced);

  const [nowMs, setNowMs] = useState(() => Date.now());
  const prevSyncStatusRef = useRef(syncStatus);

  useEffect(() => {
    if (bugStartMs === null) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [bugStartMs]);

  useEffect(() => {
    const prev = prevSyncStatusRef.current;
    prevSyncStatusRef.current = syncStatus;
    if (syncStatus === 'error' && prev !== 'error') {
      showToast('Đồng bộ lỗi · thử lại');
    } else if (syncStatus === 'success' && prev !== 'success') {
      markSnapshotSynced(snapshotUpdatedAt);
    }
  }, [syncStatus, snapshotUpdatedAt, markSnapshotSynced]);

  const elapsedSec =
    bugStartMs !== null ? Math.max(0, Math.floor((nowMs - bugStartMs) / 1000)) : 0;
  const isBugOver = elapsedSec >= 2700;

  const hasToken = Boolean(syncConfig.token.trim());
  const hasUnsyncedChanges =
    !hasToken ||
    (lastSyncedSnapshotAt !== '' && snapshotUpdatedAt > lastSyncedSnapshotAt);

  const syncDot: 'ok' | 'warn' | 'err' =
    syncStatus === 'error'
      ? 'err'
      : syncStatus === 'syncing' || hasUnsyncedChanges
        ? 'warn'
        : 'ok';

  const toggleTool = (kind: 'idea' | 'bug' | 'sync') => {
    if (overlay?.kind === kind) {
      closeOverlay();
    } else {
      openOverlay({ kind });
    }
  };

  return (
    <div className="tools">
      <IconButton
        aria-label="Cất ý tưởng"
        title="Cất ý tưởng"
        aria-expanded={overlay?.kind === 'idea'}
        onClick={() => toggleTool('idea')}
      >
        <Lightbulb size={19} strokeWidth={1.75} aria-hidden="true" />
      </IconButton>

      {bugStartMs !== null ? (
        <button
          type="button"
          className={`timerpill ${isBugOver ? 'over' : ''}`.trim()}
          aria-label="Gỡ bug 45 phút"
          title="Gỡ bug 45′"
          aria-expanded={overlay?.kind === 'bug'}
          onClick={() => toggleTool('bug')}
        >
          <Timer size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{formatElapsed(elapsedSec)}</span>
        </button>
      ) : (
        <IconButton
          aria-label="Gỡ bug 45 phút"
          title="Gỡ bug 45′"
          aria-expanded={overlay?.kind === 'bug'}
          onClick={() => toggleTool('bug')}
        >
          <Timer size={19} strokeWidth={1.75} aria-hidden="true" />
        </IconButton>
      )}

      <IconButton
        aria-label="Đồng bộ"
        title="Đồng bộ"
        dot={syncDot}
        aria-expanded={overlay?.kind === 'sync'}
        onClick={() => toggleTool('sync')}
      >
        <Cloud size={19} strokeWidth={1.75} aria-hidden="true" />
      </IconButton>

      <IconButton
        aria-label="Đổi sáng tối"
        title="Sáng/Tối"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        {theme === 'dark' ? (
          <Sun size={19} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Moon size={19} strokeWidth={1.75} aria-hidden="true" />
        )}
      </IconButton>
    </div>
  );
}
