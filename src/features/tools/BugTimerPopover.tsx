import { useEffect, useState } from 'react';
import { Copy } from 'lucide-react';
import { buildMentorCheckinMarkdown } from '../../lib/github-sync';
import { useLearningStore } from '../../stores/useLearningStore';
import { Button, Sheet, showToast } from '../../ui/primitives';
import { pickNextTask } from '../../ui/selectors';
import { useUiSession } from '../../ui/sessionState';

const TIMEBOX_SEC = 2700;

function fmtTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function composeBlockerNote(err: string, guess: string, tried: string): string {
  return [
    err.trim(),
    guess.trim() ? `Đoán: ${guess.trim()}` : '',
    tried.trim() ? `Đã thử: ${tried.trim()}` : '',
  ]
    .filter((part) => part.length > 0)
    .join(' · ');
}

export interface BugTimerPopoverProps {
  open?: boolean;
  onClose?: () => void;
}

export function BugTimerPopover({
  open: openProp,
  onClose: onCloseProp,
}: BugTimerPopoverProps = {}) {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const bugStartMs = useUiSession((s) => s.bugStartMs);
  const startBugTimer = useUiSession((s) => s.startBugTimer);
  const stopBugTimer = useUiSession((s) => s.stopBugTimer);

  const snapshot = useLearningStore((s) => s.snapshot);
  const setActiveBlockerNote = useLearningStore((s) => s.setActiveBlockerNote);

  const open = openProp ?? overlay?.kind === 'bug';
  const baseClose = onCloseProp ?? closeOverlay;

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [askEarly, setAskEarly] = useState(false);
  const [err, setErr] = useState(() => snapshot.activeBlockerNote);
  const [guess, setGuess] = useState('');
  const [tried, setTried] = useState('');

  useEffect(() => {
    if (!open) return;
    setNowMs(Date.now());
    if (!bugStartMs) return;
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, bugStartMs]);

  const elapsedSec = bugStartMs
    ? Math.max(0, Math.floor((nowMs - bugStartMs) / 1000))
    : 0;
  const showMentorForm = Boolean(
    (bugStartMs && elapsedSec >= TIMEBOX_SEC) || askEarly,
  );

  const persistDraft = (nextErr = err, nextGuess = guess, nextTried = tried) => {
    const composed = composeBlockerNote(nextErr, nextGuess, nextTried);
    if (composed !== snapshot.activeBlockerNote) {
      setActiveBlockerNote(composed);
    }
  };

  const handleClose = () => {
    if (showMentorForm) {
      persistDraft();
    }
    baseClose();
  };

  const handleCopy = async () => {
    persistDraft();
    const latestSnapshot = useLearningStore.getState().snapshot;
    const md = buildMentorCheckinMarkdown({
      snapshot: latestSnapshot,
      task: pickNextTask(latestSnapshot) ?? undefined,
      traceback: err,
      hypothesis: guess,
      triedWhat: tried,
    });
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(md);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = md;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      ta.remove();
    }
    showToast(copied ? 'Đã sao chép gói hỏi Mentor' : 'Đã lưu gói hỏi Mentor');
  };

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      variant="pop"
      title={showMentorForm ? 'Hết 45′ · Hỏi Mentor' : 'Gỡ bug 45′'}
      ariaLabel={showMentorForm ? 'Hết 45 phút hỏi Mentor' : 'Gỡ bug 45 phút'}
      bodyClassName={showMentorForm ? 'gap3' : ''}
    >
      {!bugStartMs && !showMentorForm && (
        <>
          <div className="bigtime">45:00</div>
          <Button
            variant="primary"
            block
            onClick={() => {
              setAskEarly(false);
              startBugTimer();
              baseClose();
            }}
          >
            Bắt đầu tự gỡ
          </Button>
          <p
            className="muted"
            style={{
              fontSize: 'var(--t-xs)',
              textAlign: 'center',
              margin: 'var(--s-3) 0 0',
            }}
          >
            Quá 45′ mới hỏi Mentor — chỉ xin hướng, không xin code.
          </p>
        </>
      )}

      {bugStartMs && !showMentorForm && (
        <>
          <div className="bigtime">{fmtTime(TIMEBOX_SEC - elapsedSec)}</div>
          <Button
            variant="secondary"
            block
            onClick={() => {
              setAskEarly(false);
              stopBugTimer();
              baseClose();
            }}
          >
            Gỡ xong · Dừng
          </Button>
          <div style={{ marginTop: 'var(--s-3)', textAlign: 'center' }}>
            <Button variant="link" onClick={() => setAskEarly(true)}>
              Đã kẹt · Mở khung hỏi sớm
            </Button>
          </div>
        </>
      )}

      {showMentorForm && (
        <>
          <input
            type="text"
            data-autofocus="true"
            className="field"
            aria-label="Lỗi gì?"
            placeholder="Lỗi gì?"
            value={err}
            onChange={(e) => setErr(e.target.value)}
            onBlur={() => persistDraft()}
          />
          <input
            type="text"
            className="field"
            aria-label="Mình đoán do"
            placeholder="Mình đoán do…"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onBlur={() => persistDraft()}
          />
          <input
            type="text"
            className="field"
            aria-label="Đã thử"
            placeholder="Đã thử…"
            value={tried}
            onChange={(e) => setTried(e.target.value)}
            onBlur={() => persistDraft()}
          />
          <Button
            variant="primary"
            block
            onClick={() => void handleCopy()}
          >
            <Copy size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>Sao chép gói hỏi</span>
          </Button>
          <div>
            <Button
              variant="link"
              onClick={() => {
                setAskEarly(false);
                stopBugTimer();
              }}
            >
              Dừng đồng hồ
            </Button>
          </div>
        </>
      )}
    </Sheet>
  );
}

export default BugTimerPopover;
