# DreamBigDream · Gói thiết kế UX v2 "Quiet Desk"

> Mở app lúc 21:15 → trong 3 giây biết: **đang ở đâu · làm 1 việc gì · bấm đâu để học · bấm đâu để xong.**

Chỉ thay giao diện. Dữ liệu, store, đồng bộ, test, CI giữ nguyên 100%.

## Xem nhanh
<img src="screenshots/01-today-code-light.png" width="640"> <img src="screenshots/m01-today-code.png" width="190">

**Trước**: header 4 tầng, 24 nút tuần, mã `L0–L4` `P0` `BOARD-01`, mọi mô tả xổ ra cùng lúc.
**Sau**: 3 tab · 1 thẻ **Việc tiếp theo** · 1 nút cam.

**Thay đổi cốt lõi**
1. 3 tab thay cho mọi thứ: **Hôm nay · Lộ trình · Kho**. Công cụ phụ thành 4 icon nhỏ góc phải.
2. Màn Hôm nay = 1 cột: Tuần → Tiếp tục → **Việc tiếp theo** → Cả tuần. Còn lại gập.
3. Hero tự đổi ca theo giờ: **Ban ngày · Đọc** (3 tài liệu) / **Tối nay · Code** (Bắt đầu code).
4. **Chốt buổi 30 giây**: 1 sheet — chọn bậc · chọn cảm giác · 1 dòng "mai bắt đầu từ" → Lưu.
5. Việt hóa mã: `L0–L4` → `Chưa học · Hiểu ý · Theo mẫu · Tự code · Làm chủ`; `P1/P2` → `Nên làm/Thêm`; `BOARD-01` → `Chặng 1 · Nền tảng Backend`; 40 tên bài rút còn ≤ 34 ký tự.
6. Bản đồ mặc định là **danh sách 5 chặng**; Sơ đồ React Flow chỉ tải khi bấm (nhẹ cho PC 8GB).

## Cấu trúc gói
```
design/ux-v2/
├─ README.md              ← bạn đang đọc (kèm prompt gửi AGY bên dưới)
├─ 01-FLOW.md             ← bài kiểm tra 3 giây, sơ đồ màn, 5 luồng chính
├─ 02-SCREENS.md          ← đặc tả S0–S10: bố cục, copy nguyên văn, trạng thái, gọi store nào
├─ 03-DESIGN-SYSTEM.md    ← luật cứng, màu, chữ, khoảng cách, component, hiệu năng
├─ 04-BUILD-PLAN.md       ← bản đồ file, 9 lát cắt, cổng nghiệm thu, ánh xạ store, đổi tên token
├─ code/                  ← CODE THẬT, copy thẳng vào dự án (đã chạy typecheck + test xanh)
│  ├─ tokens.css
│  ├─ ui-labels.ts        → src/ui/labels.ts
│  ├─ ui-selectors.ts     → src/ui/selectors.ts
│  └─ ui-selectors.test.ts→ tests/unit/ui-selectors.test.ts
├─ prototype/             ← bản click được, dữ liệu thật 40 bài / 36 nguồn
│  ├─ index.html  app.js  proto.css  data.js
│  ├─ frame.html          ← khung 390×844 để chụp mobile
│  └─ shoot.sh            ← chụp lại toàn bộ ảnh
└─ screenshots/           ← 28 ảnh chuẩn đối chiếu (desktop, mobile, sáng/tối, 4 tỷ lệ)
```

## Chạy prototype
```powershell
npx vite design/ux-v2 --port 5199
```
Mở `http://localhost:5199/prototype/index.html`. Mọi trạng thái đều mở được bằng URL, ví dụ `#/today?shift=code&sheet=checkin`, `#/journey?view=graph`, `#/library?tab=skills`, thêm `&theme=dark`.

---

## Prompt gửi AGY (copy nguyên khối)

```text
Bạn là dev thực thi dự án DreamBigDream (Vite + React 19 + TS strict + Tailwind v4 + Zustand + Dexie + @xyflow/react).
Nhiệm vụ: thay toàn bộ giao diện theo gói thiết kế design/ux-v2/. KHÔNG đổi logic, dữ liệu, store, sync, CI.

Đọc theo thứ tự: design/ux-v2/README.md → 01-FLOW.md → 02-SCREENS.md → 03-DESIGN-SYSTEM.md → 04-BUILD-PLAN.md.
Mở prototype (npx vite design/ux-v2 --port 5199 → /prototype/index.html) và ảnh trong design/ux-v2/screenshots/ làm chuẩn hình ảnh.

Luật:
- Làm đúng 9 lát cắt S1→S9 trong 04-BUILD-PLAN.md, mỗi lát 1 git commit riêng, tiêu đề rõ ràng.
- Bước đầu tiên: copy nguyên 3 file trong design/ux-v2/code/ vào đúng đích, chạy `npm run typecheck && npm test` phải xanh.
- Không sửa file trong danh sách "KHÔNG sửa" (§0 của 04-BUILD-PLAN.md). Không đổi tên ActiveView.
- Mọi chữ hiển thị lấy từ src/ui/labels.ts, copy khớp nguyên văn 02-SCREENS.md. Không thêm câu giải thích ra màn chính.
- Mỗi .tsx < 250 dòng, cấm any, chỉ animate opacity/transform, React.lazy cho React Flow + Reader + các sheet ít dùng.
- Sau mỗi lát UI: chụp app thật cùng kích thước với ảnh chuẩn tương ứng, tự mở ảnh so sánh, lệch thì sửa trước khi commit.
- Kết thúc: chạy cổng nghiệm thu §3 của 04-BUILD-PLAN.md, tick đủ checklist, cập nhật DESIGN.md / PRODUCT.md / STATE.md, push main.
Chỉ hỏi lại tôi 1 lần duy nhất trước khi bắt đầu nếu có điểm thật sự mơ hồ; sau đó làm tới cùng.
```
