import { useState } from 'react';
import { getBoardForWeek, useLearningStore } from '../../stores/useLearningStore';
import {
  Button,
  Segmented,
  type SegmentedOption,
  Sheet,
  showToast,
} from '../../ui/primitives';
import { useUiSession } from '../../ui/sessionState';

type AddSourceMode = 'url' | 'note';

const ADD_SOURCE_MODES: ReadonlyArray<SegmentedOption<AddSourceMode>> = [
  { value: 'url', label: 'Dán link' },
  { value: 'note', label: 'Tự ghi chú' },
];

export interface AddSourceSheetProps {
  open?: boolean;
  onClose?: () => void;
}

export function AddSourceSheet({
  open: openProp,
  onClose: onCloseProp,
}: AddSourceSheetProps = {}) {
  const overlay = useUiSession((s) => s.overlay);
  const closeOverlay = useUiSession((s) => s.closeOverlay);
  const snapshot = useLearningStore((s) => s.snapshot);
  const triggerCloudScrape = useLearningStore((s) => s.triggerCloudScrape);
  const addCustomSource = useLearningStore((s) => s.addCustomSource);

  const [mode, setMode] = useState<AddSourceMode>('url');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [noteUrl, setNoteUrl] = useState('');
  const [busy, setBusy] = useState(false);

  const open = openProp ?? overlay?.kind === 'add-source';
  const handleClose = onCloseProp ?? closeOverlay;

  const handleSubmit = async () => {
    if (busy) return;

    if (mode === 'url') {
      const cleanUrl = url.trim();
      if (!cleanUrl) {
        showToast('Nhập đường dẫn tài liệu trước đã');
        return;
      }
      setBusy(true);
      try {
        await triggerCloudScrape({ url: cleanUrl });
        setUrl('');
        showToast('Đã gửi yêu cầu cào tài liệu');
        handleClose();
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : 'Không thể gửi yêu cầu cào tài liệu',
        );
      } finally {
        setBusy(false);
      }
      return;
    }

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      showToast('Nhập tiêu đề trước đã');
      return;
    }

    const validUrl =
      noteUrl.trim() || `https://dreambigdream.local/notes/${Date.now()}`;
    try {
      new URL(validUrl);
    } catch {
      showToast('Đường dẫn không hợp lệ');
      return;
    }

    const currentBoardId =
      getBoardForWeek(snapshot.currentWeek)?.id ?? 'BOARD-01';

    try {
      addCustomSource({
        title: cleanTitle,
        url: validUrl,
        boardId: currentBoardId,
        scrapedMarkdown: content.trim(),
      });
      setTitle('');
      setContent('');
      setNoteUrl('');
      showToast('Đã lưu tài liệu');
      handleClose();
    } catch {
      showToast('Không thể lưu tài liệu');
    }
  };

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      variant="modal"
      title="Thêm tài liệu"
      ariaLabel="Thêm tài liệu"
      bodyClassName="gap3"
      footer={
        <Button
          variant="primary"
          block
          disabled={busy}
          onClick={() => void handleSubmit()}
        >
          {mode === 'url' ? 'Cào ngay' : 'Lưu'}
        </Button>
      }
    >
      <Segmented
        ariaLabel="Cách thêm tài liệu"
        value={mode}
        onChange={setMode}
        options={ADD_SOURCE_MODES}
      />

      {mode === 'url' ? (
        <>
          <input
            type="url"
            data-autofocus="true"
            className="field"
            aria-label="Đường dẫn tài liệu"
            placeholder="https://…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                void handleSubmit();
              }
            }}
          />
          <p
            className="muted"
            style={{ fontSize: 'var(--t-xs)', marginBottom: 0 }}
          >
            Máy chủ GitHub tự cào thành Markdown (~1 phút). Máy bạn không tốn RAM.
          </p>
        </>
      ) : (
        <>
          <input
            type="text"
            data-autofocus="true"
            className="field"
            aria-label="Tiêu đề"
            placeholder="Tiêu đề"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="field"
            aria-label="Nội dung Markdown"
            placeholder="Nội dung Markdown"
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <input
            type="url"
            className="field"
            aria-label="Đường dẫn tham khảo tùy chọn"
            placeholder="https://… (tùy chọn)"
            value={noteUrl}
            onChange={(e) => setNoteUrl(e.target.value)}
          />
        </>
      )}
    </Sheet>
  );
}

export default AddSourceSheet;
