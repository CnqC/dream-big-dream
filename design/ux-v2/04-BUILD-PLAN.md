# 04 · Kế hoạch thực thi cho AGY

## 0. Luật bất biến (vi phạm = trả lại)
- **KHÔNG sửa**: `src/schemas/*`, `src/data/*`, `src/db/*`, `src/lib/*`, `src/stores/useLearningStore.ts`, `scripts/*`, `.github/workflows/*`, `public/data/*`, `tests/unit/learning-engine.test.ts`, `tests/unit/markdown-parser.test.ts`, `src/features/reader/markdownParser.ts`.
- Giữ tên `ActiveView` cũ: `'cockpit'` = Hôm nay · `'skill-tree'` = Lộ trình · `'vault'` = Kho.
- Chỉ **thêm** file vào `src/ui/` + viết lại tầng `src/features/*` + `src/App.tsx` + `src/index.css` + `index.html`.
- TypeScript strict, cấm `any`, mỗi `.tsx` < 250 dòng, mọi chữ hiển thị đi qua `src/ui/labels.ts`.
- Số/phần trăm format bằng `Intl.NumberFormat('vi-VN')` hoặc chuỗi cố định — không phụ thuộc locale máy.

## 1. Bản đồ file
| Hành động | Đường dẫn |
|---|---|
| **Copy nguyên** | `code/ui-labels.ts` → `src/ui/labels.ts` · `code/ui-selectors.ts` → `src/ui/selectors.ts` · `code/ui-selectors.test.ts` → `tests/unit/ui-selectors.test.ts` |
| **Thay khối token** | `code/tokens.css` → đầu `src/index.css` (xóa token cũ, đổi tên biến trong code theo bảng §5) |
| **Tạo mới** | `src/ui/primitives/{Button,IconButton,Segmented,Chip,MasteryBar,StatusRing,Row,Accordion,Sheet,Toast,ProgressBar}.tsx` |
| | `src/features/shell/{TopBar,TabBar,ToolButtons}.tsx` |
| | `src/features/today/{TodayView,WeekHeader,ResumeBar,NextTaskHero,WeekTaskList,ReflectionCard,CheckInSheet,WeekPickerSheet,BudgetSheet,ReflectionSheet}.tsx` |
| | `src/features/journey/{JourneyView,StageAccordion}.tsx` |
| | `src/features/library/{LibraryView,SourcesPanel,SkillsPanel,JobsPanel,AddSourceSheet}.tsx` |
| | `src/features/tools/{IdeaPopover,BugTimerPopover,SyncPopover}.tsx` |
| **Viết lại vỏ** | `src/App.tsx` · `src/features/inspector/TaskInspectorDrawer.tsx` (→ Task sheet S2) · `src/features/reader/SourceSplitReaderModal.tsx` + `SourceGuideColumn.tsx` (S4) · `src/features/skill-tree/TaskGraphNode.tsx` + `GateGraphNode.tsx` + `SkillTreeToolbar.tsx` (node gọn S5) |
| **Giữ** | `ScrapedMarkdownView.tsx` (chỉ đổi class/token) · `SkillTreeCanvas.tsx` + `skillTreeLayout.ts` (chỉ chỉnh kích thước node 180px) |
| **Xóa sau khi thay xong** | `workbench/*` · `cockpit/WeeklyCockpitView.tsx` · `inspector/TaskInspectorDetails.tsx` + `TaskQuickCheckIn.tsx` · `vault/*` · `skill-tree/SkillTreeCompactList.tsx` · `skill-tree/skillTreeTokens.ts` (nếu không còn dùng) |
| **index.html** | Bỏ `Newsreader` khỏi link Google Fonts; title `DreamBigDream`. |

## 2. Các lát cắt (mỗi lát = 1 commit, ≤ 10 file)
| # | Lát | Xong khi | Ảnh đối chiếu |
|---|---|---|---|
| S1 | Nền móng: tokens, labels, selectors + test, primitives | `typecheck` + `test` xanh (12 → 16 test) | — |
| S2 | Khung: App, TopBar, TabBar, 4 nút công cụ (chưa cần popover) | 3 tab chuyển được, theme đổi được | `01`, `m01` (phần khung) |
| S3 | Hôm nay: WeekHeader, ResumeBar, NextTaskHero (2 ca), WeekTaskList, Mục tiêu tuần | Bài kiểm tra 3 giây đạt | `01` `02` `03` `m01` `m02` |
| S4 | Chốt buổi + Chọn tuần + Sức tuần + Phản biện | Luồng C ≤ 30s; hero tự sang bài kế | `04` `07` `08` `09` `10` `m03` |
| S5 | Task sheet + Reader vỏ mới | Mở từ hero/danh sách/Lộ trình đều chạy | `05` `06` `m04` `m07` |
| S6 | Lộ trình: Danh sách + Sơ đồ lazy với node gọn | React Flow chỉ tải khi bấm `Sơ đồ` (kiểm tab Network) | `11` `12` `m05` |
| S7 | Kho: Tài liệu, Thêm, Năng lực, Xin việc | Tìm/lọc chạy, stepper năng lực ghi override | `13` `14` `15` `19` `m06` |
| S8 | Công cụ: Cất ý tưởng, Gỡ bug 45′, Đồng bộ | Đồng hồ sống qua F5; gói Mentor sao chép được | `16` `17` `18` |
| S9 | Dọn dẹp + QA | Xóa file cũ, cập nhật `DESIGN.md` `PRODUCT.md` `STATE.md` | toàn bộ |

## 3. Cổng nghiệm thu cuối
1. `npm run typecheck && npm test && npm run build` xanh (≥ 16 test).
2. Chụp app thật ở `1440×900`, `390×844`, `2400×1080`, `1440×1080`, cả Sáng + Tối; đặt cạnh ảnh `design/ux-v2/screenshots/` — bố cục, thứ tự khối, copy phải khớp.
3. Checklist trải nghiệm (đóng vai người dùng thật):
   - [ ] Mở app 21:15 → thấy ngay ca Code, dòng Tiếp tục, 1 nút cam.
   - [ ] Chốt buổi đạt bậc 3 → toast → hero nhảy bài kế → vạch tuần chuyển xanh.
   - [ ] Đổi Sức tuần = Bận ở tuần 4 → bài `API Key & chuẩn hóa lỗi` gập thành dòng ẩn.
   - [ ] Reader: đổi `Đã nắm` → quay về hero, nút `Đọc tiếp` trỏ tài liệu kế.
   - [ ] Gỡ bug: bắt đầu → F5 → đồng hồ vẫn chạy.
   - [ ] Cất ý tưởng ≤ 10 giây, không rời màn đang học.
   - [ ] Đồng bộ GitHub + Xuất/Nhập JSON vẫn chạy như cũ (không đổi logic).
   - [ ] Không còn chữ `L0`…`L4`, `P0`…`P3`, `BOARD-0` nào trên UI (grep DOM).
   - [ ] Màn Hôm nay ≤ 60 từ trên màn đầu (không tính tên bài/tài liệu).
   - [ ] Tab/Esc/Enter dùng được toàn bộ; focus quay về nút mở sau khi đóng sheet.
4. Push `main` → GitHub Actions deploy → mở `https://cnqc.github.io/dream-big-dream/` kiểm lại 1 lượt.

## 4. Ánh xạ hành động → store (không viết logic mới)
| Hành động UI | Gọi |
|---|---|
| Đổi tab | `setActiveView` |
| ‹ › tuần, chọn tuần | `setCurrentWeek` |
| Sức tuần | `setWeeklyBudgetMode` |
| Lưu Chốt buổi | `updateTaskProgress` + `setResumeBreadcrumb` |
| Trạng thái đọc / ghi chú nguồn | `updateSourceProgress` |
| Phản biện | `saveWeekReflection(week, answers)` |
| Năng lực ± / Về tự động | `setCompetencyOverride(id, n \| null)` |
| Tick xin việc | `toggleReadinessCheck` |
| Cất / xóa ý tưởng | `addParkedIdea` / `removeParkedIdea` |
| Gỡ bug: ghi chú | `setActiveBlockerNote` + `buildMentorCheckinMarkdown` |
| Thêm nguồn | `triggerCloudScrape` / `addCustomSource` |
| Đồng bộ / cài đặt | `syncWithGitHub` / `setSyncConfig` |
| Xuất / Nhập | `exportSnapshotJson` / `importSnapshotJson` |
| Mở bài / mở nguồn | `openTaskInspector` / `openSourceReader` |
| Theme | `setTheme` |

## 5. Đổi tên token CSS (cũ → mới)
`--bg-canvas→--bg` · `--bg-surface/--bg-elevated→--surface` · `--bg-subtle→--sunken` · `--bg-overlay→--overlay` · `--fg-primary→--fg` · `--fg-secondary→--fg-2` · `--fg-muted→--fg-3` · `--fg-on-accent→--on-accent` · `--border-subtle→--line` · `--border-strong→--line-strong` · `--accent-primary→--accent` · `--accent-primary-hover→--accent-hover` · `--accent-primary-soft→--accent-soft` · `--status-mastered→--ok` · `--status-active→--doing` · `--status-blocked→--stuck` · `--status-info` → bỏ (dùng `--fg-2`) · `--font-display` → bỏ (dùng `--font`) · `--font-sans→--font` · `--font-mono→--mono`.
