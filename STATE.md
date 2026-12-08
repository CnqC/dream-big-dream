# STATE.md — DreamBigDream Learning OS

## Trạng thái hiện tại
- **Phiên bản giao diện**: **UX v2 — "Quiet Desk"** (thực thi trọn vẹn gói thiết kế `design/ux-v2/` theo 9 lát cắt `S1 → S9`).
- **Tầng lõi giữ nguyên 100%**: `src/schemas/*`, `src/data/*`, `src/db/*`, `src/lib/*`, `src/stores/useLearningStore.ts`, `src/features/reader/markdownParser.ts`, `scripts/*`, `.github/workflows/*`, `public/data/*`.

## Tiến độ 9 Lát cắt UX v2 (`S1 → S9`)
- [x] `S1`: Nền móng Quiet Desk — CSS tokens OKLCH (`src/index.css`), `index.html` (2 font `Be Vietnam Pro` + `JetBrains Mono`), `src/ui/labels.ts`, `src/ui/selectors.ts` + `tests/unit/ui-selectors.test.ts` (16/16 unit tests PASS), `src/ui/sessionState.ts` và 11 UI primitives (`src/ui/primitives/*`).
- [x] `S2`: Khung Shell — `TopBar`, `TabBar` di động `64px + safe-area` và `ToolButtons` (ý tưởng, pill đồng hồ bug trực tiếp, chấm trạng thái đồng bộ, đổi Sáng/Tối).
- [x] `S3`: Màn `Hôm nay` cột đơn `680px` — `WeekHeader`, `ResumeBar`, `NextTaskHero` tự nhận ca Đọc/Code, `ReflectionCard`, `WeekTaskList` tự ẩn bài phụ khi tuần bận và `Mục tiêu tuần`.
- [x] `S4`: Bốn Sheet học tập — `CheckInSheet` chốt buổi 30 giây, `WeekPickerSheet` lưới 24 tuần theo 5 chặng, `BudgetSheet` sức tuần và `ReflectionSheet` phản biện từng câu `1/3..3/3`.
- [x] `S5`: `TaskInspectorDrawer` (6 accordion mở sẵn theo ca học) & `SourceSplitReaderModal` toàn màn (cột Hướng dẫn + Bài gốc `<= 68ch`, sao chép code, nút `Đã nắm` tự quay về và tiến tới nguồn kế tiếp).
- [x] `S6`: Màn `Lộ trình` — `StageAccordion` 5 chặng mặc định + `React.lazy` `SkillTreeCanvas` node gọn `180px` và chip lọc chặng.
- [x] `S7`: Màn `Kho` — `SourcesPanel`, `AddSourceSheet` (`Dán link` cào GitHub Actions / `Tự ghi chú`), `SkillsPanel` stepper `±0.5` và `JobsPanel` 22 mục sẵn sàng ứng tuyển.
- [x] `S8`: Ba Popover Công cụ (`IdeaPopover`, `BugTimerPopover` lưu `localStorage` qua `F5`, `SyncPopover` GitHub 2 chiều & JSON) + ghép hoàn chỉnh `src/App.tsx` với skeleton tải trang và tách chunk lazy.
- [x] `S9`: Xóa 11 tệp UI v1 cũ, vượt toàn bộ cổng kiểm thử (`typecheck`, `16/16` Vitest, `vite build`, `unslop-anything`, `safe-anything`, Puppeteer E2E 10 tiêu chí UX & chụp đối chiếu đa độ phân giải Sáng/Tối), cập nhật `DESIGN.md` / `PRODUCT.md` / `STATE.md` và xuất bản GitHub Pages.
