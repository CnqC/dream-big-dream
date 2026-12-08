# DESIGN.md — Quiet Desk (UX v2)

## 1. Triết lý "Quiet Desk" (Bàn Học Tĩnh)
- **Mục tiêu 3 giây lúc 21:15**: Sau ngày làm việc dài, mở app lên trong 3 giây thấy ngay **1 việc tiếp theo** và **1 nút cam duy nhất** (`Bắt đầu code` hoặc `Đọc tiếp`), dưới `<= 60` từ khung giao diện trên màn đầu.
- **Một màn = Một nút chính**: Mỗi màn hình hoặc hộp thoại đang mở chỉ có tối đa **1 nút chính màu đất nung** (`--accent`). Mọi hành động phụ dùng nút viền (`secondary`) hoặc liên kết (`link`).
- **Không rò rỉ mã kỹ thuật**: Cấm hiển thị `L0..L4`, `P0..P3`, `BOARD-0x` ra giao diện người học; toàn bộ đi qua từ điển nhãn `src/ui/labels.ts` (`Chưa học → Hiểu ý → Theo mẫu → Tự code → Làm chủ`, `Chặng 1..5`).
- **Hai chế độ ánh sáng ấm theo ca học**:
  - **Day Paper (`data-theme="light"`)**: Giấy ấm dịu mắt (`oklch(0.977 0.008 80)`) cho ca đọc tài liệu ban ngày trên Laptop.
  - **Night Graphite (`data-theme="dark"`)**: Than chì ấm (`oklch(0.18 0.01 68)`) chống chói cho ca gõ code `21:15–23:00` trên PC ở nhà.

## 2. Typography & Bố cục (Chỉ 2 Font · 5 Cỡ Chữ)
- **UI & Nội dung tiếng Việt**: `Be Vietnam Pro` (`400`, `500`, `600`, `700`), độ rộng đọc tài liệu `<= 68ch`.
- **Mã bài, Đồng hồ, Tiến độ & Code**: `JetBrains Mono` (`400`, `500`, bật `tabular-nums` cho mọi con số).
- **Khung trang**:
  - `Hôm nay`: cột đơn tập trung `max-width: 680px` (`--w-focus`).
  - `Lộ trình` & `Kho`: khung rộng vừa đủ `max-width: 960px` (`--w-wide`).
  - Mobile `< 768px`: ẩn thanh tab trên, dùng `TabBar` cố định đáy `64px + safe-area`, vùng chạm tối thiểu `44×44px`.

## 3. Kỷ luật Anti-Slop & Hiệu năng PC `<= 8GB RAM`
- 100% màu sắc và khoảng cách dùng token OKLCH trong `src/index.css` (`--bg`, `--surface`, `--sunken`, `--fg`, `--fg-2`, `--fg-3`, `--accent`, `--ok`, `--doing`, `--stuck`).
- Không `backdrop-filter: blur`, không gradient trang trí, không lồng thẻ trong thẻ (`card-inside-card`), không emoji làm icon (`lucide-react` nét `1.75`), chỉ chuyển động `transform` và `opacity` tôn trọng `prefers-reduced-motion: reduce`.
- Tách gói tải lười (`React.lazy`) cho `SkillTreeCanvas` (React Flow chỉ tải khi bấm `Sơ đồ`), `SourceSplitReaderModal`, `AddSourceSheet` và `SyncPopover`.
