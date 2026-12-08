import { create } from 'zustand';
import { getShift, type Shift } from './selectors';

const BUG_TIMER_KEY = 'dbd_bug_timer_start';
const LAST_SYNCED_AT_KEY = 'dbd_last_synced_updated_at';

function readBugTimerStart(): number | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(BUG_TIMER_KEY);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function readLastSyncedUpdatedAt(): string {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    return window.localStorage.getItem(LAST_SYNCED_AT_KEY) ?? '';
  } catch {
    return '';
  }
}

export type UiOverlay =
  | null
  | { kind: 'checkin'; taskId?: string }
  | { kind: 'week' }
  | { kind: 'budget' }
  | { kind: 'reflection' }
  | { kind: 'add-source' }
  | { kind: 'idea' }
  | { kind: 'bug' }
  | { kind: 'sync' };

export interface UiSessionState {
  shiftOverride: Shift | null;
  overlay: UiOverlay;
  bugStartMs: number | null;
  lastSyncedSnapshotAt: string;

  getEffectiveShift: () => Shift;
  setShiftOverride: (shift: Shift) => void;
  openOverlay: (overlay: Exclude<UiOverlay, null>) => void;
  closeOverlay: () => void;
  startBugTimer: () => void;
  stopBugTimer: () => void;
  markSnapshotSynced: (updatedAt: string) => void;
}

export const useUiSession = create<UiSessionState>((set, get) => ({
  shiftOverride: null,
  overlay: null,
  bugStartMs: readBugTimerStart(),
  lastSyncedSnapshotAt: readLastSyncedUpdatedAt(),

  getEffectiveShift: () => get().shiftOverride ?? getShift(),

  setShiftOverride: (shift) => set({ shiftOverride: shift }),

  openOverlay: (overlay) => set({ overlay }),

  closeOverlay: () => set({ overlay: null }),

  startBugTimer: () => {
    const now = Date.now();
    try {
      window.localStorage?.setItem(BUG_TIMER_KEY, String(now));
    } catch {
      // ignore storage quota errors
    }
    set({ bugStartMs: now });
  },

  stopBugTimer: () => {
    try {
      window.localStorage?.removeItem(BUG_TIMER_KEY);
    } catch {
      // ignore
    }
    set({ bugStartMs: null });
  },

  markSnapshotSynced: (updatedAt) => {
    try {
      window.localStorage?.setItem(LAST_SYNCED_AT_KEY, updatedAt);
    } catch {
      // ignore
    }
    set({ lastSyncedSnapshotAt: updatedAt });
  },
}));
