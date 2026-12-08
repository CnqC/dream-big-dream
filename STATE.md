# STATE.md — DreamBigDream Learning OS

## Trạng thái hiện tại
- **Chế độ**: Luồng B (`Surgical Bugfix & E2E Verification`)
- **Mục tiêu**: Xử lý triệt để lỗi treo trình duyệt khi mở `Split-Reader` và lỗi chặn click trên Node `Skill-Tree 2D`, kiểm chứng thực tế bằng trình duyệt tự động qua toàn bộ 36 nguồn tài liệu và đẩy bản vá CI/CD lên `https://cnqc.github.io/dream-big-dream/`.

## Hàng đợi Lát cắt
- [x] `SLICE-01`..`SLICE-05`: Hoàn tất kiến trúc Learning OS Web App, 5 Boards · 40 Tasks · 24 Tuần · 36 Nguồn đã cào và xuất bản GitHub Pages.
- [x] `SLICE-06`: Khắc phục tận gốc 2 lỗi tương tác `Split-Reader`:
  1. `src/features/reader/markdownParser.ts`: Xử lý tiêu đề cấp 4–6 (`####..######`), đường phân cách `---`, trích dẫn `>` và thêm bất biến tiến trình vòng lặp `i > startIndex` chống treo luồng chính 100% (kèm bộ test `tests/unit/markdown-parser.test.ts` quét trọn 36 nguồn trong 20ms).
  2. `src/features/skill-tree/SkillTreeCanvas.tsx` & `TaskGraphNode.tsx`: Bật `elementsSelectable={true}`, `nopan` và `.react-flow__node { pointer-events: all !important; }` cùng `defaultViewport` `0.84x` để bấm mở `Split-Reader` và `TaskInspectorDrawer` trực tiếp từ các thẻ trên bản đồ 2D mượt tức thì.
