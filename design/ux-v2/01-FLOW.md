# 01 · Luồng & Kiến trúc thông tin

## Bài kiểm tra 3 giây (thước đo duy nhất)
Mở app lúc 21:15, không cuộn, phải trả lời được:

| Câu hỏi | Trả lời ở đâu trên màn **Hôm nay** |
|---|---|
| Mình đang ở đâu? | `Tuần 3 / 24` + `Chặng 1 · Nền tảng Backend` + 2–3 vạch tiến độ tuần |
| Hôm nay làm đúng 1 việc gì? | Thẻ **Việc tiếp theo** — 1 tên bài ngắn, chữ to nhất màn hình |
| Bấm đâu để đọc / code? | 1 nút cam duy nhất: `Đọc tiếp: …` (ban ngày) hoặc `Bắt đầu code` (tối) |
| Bấm đâu để xong? | Nút viền `Xong buổi` ngay cạnh |

## Bản đồ màn hình (chỉ 3 đích + lớp phủ)

```
┌──────────── TopBar ────────────────────────────────────────────┐
│ D DreamBig   [Hôm nay] Lộ trình  Kho        💡  ⏱  ☁•  ☾       │  ← Mobile: 3 tab xuống đáy
└────────────────────────────────────────────────────────────────┘
  HÔM NAY (mặc định)        LỘ TRÌNH                  KHO
  ├ Tuần ‹ › + Sức tuần     ├ Danh sách 5 chặng       ├ Tài liệu (tìm, lọc, + Thêm)
  ├ Tiếp tục (breadcrumb)   │  └ bài theo tuần + Cổng ├ Năng lực (12 thanh)
  ├ VIỆC TIẾP THEO (hero)   └ Sơ đồ (React Flow lazy) └ Xin việc (22 ô tick)
  ├ Phản biện tuần (T7/CN)
  ├ Cả tuần (danh sách)
  └ Mục tiêu tuần (gập)

  LỚP PHỦ (mở từ bất kỳ đâu, đóng bằng Esc / nền tối / nút X)
  ├ Task sheet      (drawer phải 560px · mobile toàn màn)
  ├ Chốt buổi       (modal 520px · mobile bottom-sheet)
  ├ Reader          (toàn màn, chia 2 cột · mobile 2 tab)
  ├ Chọn tuần / Sức tuần / Phản biện / Thêm tài liệu  (modal)
  └ Công cụ: Cất ý tưởng / Gỡ bug 45′ / Đồng bộ        (popover dưới icon)
```

## Luồng chính

```mermaid
flowchart LR
  O([Mở app]) --> T[Hôm nay]
  T -->|giờ < 18:00| R[Ca Đọc: 3 tài liệu]
  T -->|giờ ≥ 18:00| C[Ca Code]
  R -->|Đọc tiếp| RD[Reader] -->|Đã nắm| R
  C -->|Bắt đầu code| TS[Task sheet: các bước] -->|Chốt kết quả| CI
  R -->|Xong buổi| CI[Chốt buổi 30 giây]
  C -->|Xong buổi| CI
  CI -->|Lưu| T2[Hôm nay: hero tự chuyển sang bài kế]
  T2 -->|tuần hết bài| W[Xong tuần → Trả lời 3 câu → Sang tuần sau]
```

### Luồng A — Ban ngày, Laptop (30–45′)
1. Mở app → hero tự ở tab **Ban ngày · Đọc** (theo giờ máy).
2. Thấy 3 tài liệu của bài, cái đã đọc có tick xanh.
3. Bấm `Đọc tiếp: Python Tutorial` → Reader mở: cột trái **Đọc gì / Bỏ gì / Ý chính**, cột phải bài gốc.
4. Bấm `Đã nắm` → quay lại, nút tự chỉ sang tài liệu kế.

### Luồng B — Tối 21:15, PC nhà (code)
1. Mở app → hero ở **Tối nay · Code**, ngay trên là dòng **Tiếp tục: …** (câu tự ghi hôm qua).
2. `Bắt đầu code` → Task sheet mở sẵn mục **Các bước**.
3. Kẹt? Icon ⏱ → `Bắt đầu tự gỡ` → đồng hồ chạy trên TopBar. Quá 45′ → điền 3 ô → `Sao chép gói hỏi`.
4. Thấy tool mới hay? Icon 💡 → gõ 1 dòng → `Cất` (≤10 giây).

### Luồng C — Chốt buổi (≤ 30 giây, 3 chạm + 1 dòng)
1. `Xong buổi` → sheet **Chốt buổi**.
2. Chạm 1 trong 4 bậc → chạm 1 cảm giác → gõ 1 câu "Mai bắt đầu từ…" → `Lưu`.
3. Bằng chứng/lỗi: gập sẵn, tùy chọn.
4. Đạt bậc **Tự code** → toast "Đạt bài!", hero nhảy sang bài kế.

### Luồng D — Cuối tuần
- T7/CN (hoặc khi hết bài tuần): thẻ **Phản biện cuối tuần** xuất hiện giữa hero và danh sách.
- Trả lời từng câu một (1/3 → 2/3 → 3/3), không bao giờ hiện 3 ô cùng lúc.
- Khi tuần xong: hero đổi thành **Xong tuần này rồi** + `Sang tuần sau`.

### Luồng E — Tuần bận
- Chip `Sức tuần: Chuẩn ▾` → chọn **Bận** → bài không bắt buộc gập thành 1 dòng `+ 1 bài phụ đang ẩn`.

## Phân tầng theo tần suất

| Tần suất | Chỗ đặt | Ví dụ |
|---|---|---|
| Mỗi buổi | Hero (to, giữa) | Đọc tiếp, Bắt đầu code, Xong buổi |
| Vài lần/buổi | Icon TopBar | Gỡ bug 45′, Cất ý tưởng |
| Mỗi tuần | Hiện có điều kiện / gập | Phản biện, Mục tiêu tuần, Sức tuần |
| Thỉnh thoảng | Tab Lộ trình / Kho | Bản đồ, tìm tài liệu, năng lực, xin việc |
| Hiếm | Trong popover | Token GitHub, Xuất/Nhập JSON |
