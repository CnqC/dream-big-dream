import { useState } from 'react';
import { X } from 'lucide-react';
import { getBoardForWeek, useLearningStore } from '../../stores/useLearningStore';
import {
  Accordion,
  Button,
  IconButton,
  Sheet,
  showToast,
} from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

export function extractGateShort(unlockGate: string): string {
  const mGate = /\bM([1-5])\b/i.exec(unlockGate);
  if (mGate) {
    return `M${mGate[1]}`;
  }
  const mStage = /(?:board|chặng|cổng)[-\s]*0?([1-5])/i.exec(unlockGate);
  if (mStage) {
    return `M${mStage[1]}`;
  }
  return 'M1';
}

export interface IdeaPopoverProps {
  open?: boolean;
  onClose?: () => void;
}

export function IdeaPopover({
  open: openProp,
  onClose: onCloseProp,
}: IdeaPopoverProps = {}) {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const snapshot = useLearningStore((s) => s.snapshot);
  const addParkedIdea = useLearningStore((s) => s.addParkedIdea);
  const removeParkedIdea = useLearningStore((s) => s.removeParkedIdea);

  const [title, setTitle] = useState('');

  const open = openProp ?? overlay?.kind === 'idea';
  const handleClose = onCloseProp ?? closeOverlay;

  const handleSave = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const board = getBoardForWeek(snapshot.currentWeek);
    addParkedIdea({
      title: cleanTitle,
      category: 'tech_tool',
      unlockGate: `M${board?.number ?? 1}`,
      note: '',
    });
    setTitle('');
    showToast('Đã cất · quay lại học');
    handleClose();
  };

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      variant="pop"
      title="Cất ý tưởng"
      ariaLabel="Cất ý tưởng"
      bodyClassName="gap3"
    >
      <input
        type="text"
        data-autofocus="true"
        className="field"
        aria-label="Ý tưởng mới"
        placeholder="Tool / ý tưởng mới thấy…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleSave();
          }
        }}
      />

      <Button variant="primary" block onClick={handleSave}>
        Cất · quay lại học
      </Button>

      {snapshot.parkedIdeas.length === 0 ? (
        <p
          className="muted"
          style={{ fontSize: 'var(--t-xs)', marginBottom: 0 }}
        >
          Chưa có ý tưởng nào.
        </p>
      ) : (
        <Accordion title="Đã cất" count={snapshot.parkedIdeas.length}>
          <div className="rows">
            {snapshot.parkedIdeas.map((idea) => (
              <div
                key={idea.id}
                className="row"
                style={{ minHeight: '40px' }}
              >
                <span className="rt" title={idea.title}>
                  {idea.title}
                </span>
                <span className="tag">
                  mở ở {extractGateShort(idea.unlockGate)}
                </span>
                <IconButton
                  aria-label="Xóa"
                  onClick={() => removeParkedIdea(idea.id)}
                >
                  <X size={16} strokeWidth={1.75} />
                </IconButton>
              </div>
            ))}
          </div>
        </Accordion>
      )}
    </Sheet>
  );
}

export default IdeaPopover;
