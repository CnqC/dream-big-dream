# 02 · Đặc tả từng màn hình

Quy ước: **chữ trong `code`** = copy hiển thị nguyên văn (lấy từ [`code/ui-labels.ts`](code/ui-labels.ts)).
`store.x` = hàm/field có sẵn trong `useLearningStore`. `sel.x` = hàm trong [`code/ui-selectors.ts`](code/ui-selectors.ts).
Ảnh tham chiếu nằm trong [`screenshots/`](screenshots/).

---

## S0 · Khung app (TopBar + TabBar)
Ảnh: `01-today-code-light.png`, `m01-today-code.png`

| Vùng | Desktop ≥ 768 | Mobile < 768 |
|---|---|---|
| Trái | Logo `D` + `DreamBig` | như desktop |
| Giữa | 3 tab pill: `Hôm nay` `Lộ trình` `Kho` → `store.setActiveView('cockpit' \| 'skill-tree' \| 'vault')` | ẩn → TabBar đáy cố định 64px + safe-area |
| Phải | 4 icon 44×44: 💡 Cất ý tưởng · ⏱ Gỡ bug · ☁ Đồng bộ (chấm trạng thái) · ☾/☀ theme | như desktop |

- Khi đồng hồ bug chạy: icon ⏱ biến thành pill `23:10` (mono). ≥ 45′ đổi màu `--stuck`.
- Chấm đồng bộ: xanh = `syncStatus` success/idle có token · vàng = có thay đổi chưa đẩy · đỏ = error.
- **Bỏ hẳn**: footer, dãy 24 nút tuần, dropdown tuần, 3 thông số header, thanh nhắc việc header.

---

## S1 · Hôm nay (`activeView = 'cockpit'`)
Ảnh: `01`, `02`, `03`, `09`, `m01`, `m02`. Cột đơn rộng tối đa **680px**, căn giữa.

### 1. WeekHeader
- `‹  Tuần 3 / 24  ›` — mũi tên → `store.setCurrentWeek(n±1)`; bấm chữ → sheet **Chọn tuần** (S6).
- Dòng phụ: `Chặng 1 · Nền tảng Backend` + `v0.1` (mono, mờ).
- Vạch tiến độ: 1 vạch/bài hiển thị trong tuần (xám = chưa học, vàng = đang làm, xanh = đạt) + `1/2 bài đạt` (`sel.getWeekProgress`).
- Chip phải: `Sức tuần: Chuẩn ▾` → sheet **Sức tuần** (S7).

### 2. ResumeBar (chỉ hiện khi `snapshot.resumeBreadcrumb` khác rỗng)
`↶ Tiếp tục: <câu>` + nút X (→ `store.setResumeBreadcrumb('')`). Nền `--accent-soft`.

### 3. NextTaskHero — tâm điểm duy nhất
- Segmented 2 nút: `Ban ngày · Đọc` | `Tối nay · Code`. Mặc định theo `sel.getShift()`; người dùng đổi tay thì nhớ trong session (không lưu DB).
- `Việc tiếp theo` (13px, mờ) → **tên bài ngắn** (28px desktop / 22px mobile) → MasteryBar + nhãn bậc.
- Nếu `sel.unmetPrerequisites` có phần tử: 1 dòng đỏ nhỏ `Nên xong trước: <tên ngắn>`.
- **Ca Đọc**: tối đa 3 hàng tài liệu (`task.sourceIds`): vòng trạng thái · tên ngắn · `25′` · `›`. Nút cam: `Đọc tiếp: <tài liệu chưa "Đã nắm" đầu tiên>` (mobile chỉ hiện `Đọc tiếp`). Đọc hết → nút thành `Đã đọc đủ · Sang ca code`.
- **Ca Code**: 1 dòng meta `5 bước · 1 bài tập · Twist 15′`. Nút cam: `Bắt đầu code` → Task sheet (S2) mở mục Các bước.
- Nút viền (cả 2 ca): `Xong buổi` → Chốt buổi (S3).
- Link nhỏ cuối thẻ: `Xem chi tiết bài`.
- **Trạng thái hết bài** (`sel.pickNextTask() === null`): tiêu đề `Xong tuần này rồi`, nút `Trả lời 3 câu` + `Sang tuần sau`.

### 4. ReflectionCard (chỉ khi `sel.shouldShowReflection`)
Một hàng: icon cờ · `Phản biện cuối tuần` / `3 câu · 10 phút · không nhìn tài liệu` · nút `Trả lời` → S8.

### 5. WeekTaskList — `Cả tuần`
- Hàng 52px: vòng trạng thái · tên ngắn · tag ưu tiên (chỉ khi ≠ P0: `Nên làm`/`Thêm`/`Tùy chọn`) · MasteryBar mini. Bấm → Task sheet.
- Góc phải tiêu đề: giờ của sức tuần (`10–12h`).
- Bài bị ẩn do sức tuần: 1 dòng mờ `+ 1 bài phụ đang ẩn (tuần bận)` → bấm mở ra.

### 6. Mục tiêu tuần (accordion gập sẵn)
Bên trong: `week.objective` + `Nộp cuối tuần` (deliverables). **Không** hiện acceptanceCriteria, hoursBreakdown, projectTasks ở đây (đã có trong Task sheet / Lộ trình).

---

## S2 · Task sheet (drawer phải 560px · mobile toàn màn)
Ảnh: `05-task-drawer.png`, `m07-task-drawer.png`. Gọi bằng `store.openTaskInspector(id)`.

- Đầu: mã bài mono mờ (`B1-T01`) + nút X.
- Tên ngắn (22px) → tên đầy đủ gốc (13px, mờ) → MasteryBar.
- 6 accordion, mỗi tiêu đề ≤ 2 từ + đếm:
  `Mục tiêu` · `Các bước · 5` · `Bài tập` · `Twist 15′` · `Đạt khi · 3` · `Tài liệu · 3`
  - Ca Đọc: mở sẵn **Mục tiêu**. Ca Code: mở sẵn **Các bước**. Còn lại gập.
  - `Tài liệu`: hàng giống hero, bấm → Reader.
- Chân cố định: nút cam full-width `Chốt kết quả` → S3 cho đúng bài này.
- Bỏ: daytimeSlice/eveningSlice dài, expectedOutput (gộp vào `Đạt khi` nếu cần), badge priority, danh sách competency.

---

## S3 · Chốt buổi (modal 520 · mobile bottom-sheet) — luồng 30 giây
Ảnh: `04-checkin-sheet.png`, `m03-checkin.png`

| # | Câu hỏi | Điều khiển | Ghi vào |
|---|---|---|---|
| 1 | `Mình đang ở bậc nào?` | 4 thẻ radio cao 56px: MasteryBar + `Hiểu ý`/`Theo mẫu`/`Tự code`/`Làm chủ` + 1 dòng gợi ý | `masteryLevel` (1–4); bậc 4 ⇒ `twistPassed: true` |
| 2 | `Cảm giác?` | 3 chip `Chắc tay` `Cần ôn` `Đang kẹt` | `confidence` |
| 3 | `Mai bắt đầu từ…` | 1 input, giữ giá trị cũ | `store.setResumeBreadcrumb` |
| – | `Thêm bằng chứng · tùy chọn` (gập) | 2 input: link commit/pytest · 1 lỗi sai | `evidenceLinkOrLog`, `pitfallNote` |

- Nút `Lưu` full-width. Ca Đọc ⇒ `daytimeDone: true`; ca Code ⇒ `eveningDone: true`.
- Lưu = 1 lần `store.updateTaskProgress(id, patch)` + `setResumeBreadcrumb`.
- Toast: bậc ≥ 3 → `Đạt bài! Mai gặp lại`; còn lại `Đã lưu · Mai gặp lại`. Chưa chọn bậc → toast `Chọn bậc trước đã`, không đóng.
- Mở từ hero = bài `sel.pickNextTask()`; mở từ Task sheet = bài đó.

---

## S4 · Reader (toàn màn)
Ảnh: `06-reader-split.png`, `m04-reader-guide.png`. Giữ nguyên `markdownParser.ts` + `ScrapedMarkdownView.tsx`, chỉ thay vỏ.

- Thanh đầu: `‹` · tên ngắn nguồn + `25′` · segmented trạng thái `Chưa đọc | Lướt qua | Đã nắm` → `store.updateSourceProgress`.
- Desktop: cột trái 340px **Hướng dẫn**, cột phải bài gốc (≤ 68ch, code block có nút `Sao chép`).
- Mobile: 2 tab `Hướng dẫn | Bài gốc`; segmented trạng thái ẩn, thay bằng nút `Đã nắm` cuối cột hướng dẫn.
- Cột Hướng dẫn theo thứ tự: thẻ `Đọc` (guidedPointerVi) → thẻ viền đứt `Bỏ qua` (skipNoteVi) → accordion `Ý chính · 3` (mở) → `Từ điển · n` (gập) → `Ghi chú của mình` (gập, `personalNote`) → nút `Đã nắm`.

---

## S5 · Lộ trình (`activeView = 'skill-tree'`)
Ảnh: `11-journey-list.png`, `12-journey-graph.png`, `m05-journey.png`. Rộng tối đa 960px.

- Tiêu đề `Lộ trình` + segmented `Danh sách | Sơ đồ` (mặc định Danh sách).
- Thanh tổng: `8/40 bài · 1/5 cổng`.
- **Danh sách**: 5 accordion chặng. Đầu chặng: vòng số (cam = chặng hiện tại, xanh tick = xong) · tên chặng · `v0.1 · Tuần 1–4 · 2/8`. Chặng hiện tại mở sẵn. Bên trong: nhãn `Tuần n` + hàng bài (giống S1.5) + hàng cuối `🔒 Cổng 1 · 5 tiêu chí` (bấm xổ tiêu chí).
- **Sơ đồ**: React Flow hiện có, `React.lazy` chỉ tải khi chọn tab này. Node mới = **tên ngắn (≤ 2 dòng) + MasteryBar mini**, rộng 180px. Bỏ badge, bỏ danh sách nguồn trên node. Node bài tiếp theo có viền cam. Gate node = pill tối `🔒 Cổng n`. Bộ lọc: chip chặng `Tất cả 1 2 3 4 5` (thay toolbar cũ).

---

## S6 · Chọn tuần (modal)
Ảnh: `07-week-picker.png`. 5 nhóm theo chặng; mỗi tuần 1 ô vuông số mono: xanh = mọi bài đạt · vàng = có bài đang làm · xám = chưa · viền cam = tuần hiện tại. Bấm → `setCurrentWeek` + đóng.

## S7 · Sức tuần (modal)
Ảnh: `08-budget.png`. 3 thẻ radio: `Bận 8–10h` (Chỉ giữ bài bắt buộc) · `Chuẩn 10–12h` (Bắt buộc + nên làm) · `Dồi dào 15–18h` (Làm hết, kể cả bài thêm) → `setWeeklyBudgetMode`.

## S8 · Phản biện tuần (modal, từng câu)
Ảnh: `10-reflect-sheet.png`. Tiêu đề `Phản biện tuần 3 · 1/3`, 1 câu hỏi (17px), 1 textarea, nút `Câu tiếp` / `Xong` → `saveWeekReflection(week, answers)`.

---

## S9 · Kho (`activeView = 'vault'`)
Ảnh: `13`, `14`, `15`, `19`, `m06`. Rộng tối đa 960px. Segmented `Tài liệu | Năng lực | Xin việc`.

- **Tài liệu**: ô tìm + nút cam `+ Thêm` · chip `Tất cả` `Chưa đọc` `Lướt qua` `Đã nắm` · hàng: vòng trạng thái · tên ngắn / `provider · Chặng n` · `25′`. Bấm → Reader. Rỗng: `Không có tài liệu khớp.`
- **Thêm tài liệu** (modal): segmented `Dán link | Tự ghi chú`. Dán link → 1 input URL + 1 dòng giải thích + nút `Cào ngay` (`triggerCloudScrape`). Tự ghi chú → tiêu đề + textarea Markdown + `Lưu` (`addCustomSource`).
- **Năng lực**: 12 hàng: tên (bỏ phần trong ngoặc) · thanh 0–4 với vạch mục tiêu · `1.5/3` mono. Bấm hàng → stepper −/+ 0.5 (`setCompetencyOverride`), có `Về tự động`. Chú thích 1 dòng cuối.
- **Xin việc**: thanh `8/22` · 2 nhóm `Kỹ thuật` / `Hồ sơ` · hàng checkbox chỉ hiện `label`; `detail` hiện khi bấm giữ/mở rộng (`toggleReadinessCheck`).

---

## S10 · Công cụ (popover 340px dưới icon · mobile bottom-sheet)
Ảnh: `16`, `17`, `18`.

- **Cất ý tưởng**: input `Tool / ý tưởng mới thấy…` + nút `Cất · quay lại học`. Category mặc định `tech_tool`, `unlockGate` = cổng của chặng hiện tại (tự điền, không hỏi). Danh sách đã cất gập sẵn, mỗi hàng có tag `mở ở M2` + nút xóa.
- **Gỡ bug 45′**: 3 trạng thái — Nghỉ (`45:00` to + `Bắt đầu tự gỡ` + 1 dòng nhắc luật) → Chạy (đếm ngược + `Gỡ xong · Dừng`) → Hết giờ (`Hết 45′ · Hỏi Mentor`, 3 input `Lỗi gì?` `Mình đoán do…` `Đã thử…`, nút `Sao chép gói hỏi` dùng `buildMentorCheckinMarkdown`, lưu tạm vào `setActiveBlockerNote`). Thời điểm bắt đầu lưu `localStorage` để F5 không mất.
- **Đồng bộ**: hàng trạng thái + nút cam `Đồng bộ ngay` (`syncWithGitHub('both')`). Gập: `Cài đặt GitHub` (owner/repo, branch, token password, tự đồng bộ) · `Sao lưu file` (`Xuất JSON` / `Nhập JSON`). Kéo/đẩy 1 chiều nằm trong Cài đặt.

---

## Trạng thái chung (mọi màn)
| Trạng thái | Cách hiện |
|---|---|
| Loading (`!initialized`) | Skeleton đúng khung: 1 dòng tuần + 1 thẻ hero xám + 2 hàng. Không câu chữ dài. |
| Empty | 1 câu ≤ 8 từ + 1 nút (vd `Chưa có ý tưởng nào`). |
| Error đồng bộ | Chấm đỏ trên ☁ + toast `Đồng bộ lỗi · thử lại`; chi tiết lỗi chỉ trong popover. |
| Success | Toast 1.8s đáy màn, 1 dòng. |
