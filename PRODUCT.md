# PRODUCT.md — DreamBigDream (AI Agent Engineering Learning OS · UX v2)

## 1. Mục đích cốt lõi
Bàn học cá nhân tĩnh gọn (**Quiet Desk UX v2**) giúp người mới chuyển ngành theo dõi, đọc hiểu 36 nguồn tài liệu chính thống đã cào sẵn và nghiệm thu thực chất lộ trình 6 tháng (`24 tuần · 5 Chặng · 40 Bài`) sang **AI Agent Engineer** qua dự án xuyên suốt `Personal Workforce (v0.1 → v1.0)`.

## 2. Bối cảnh sử dụng thực tế
- **Ca Đọc Ban Ngày (Laptop cá nhân)**: Mở `Hôm nay` (tự chọn `Ban ngày · Đọc` từ `05:00–17:59`), bấm `Đọc tiếp` vào trình đọc toàn màn có cột **Hướng dẫn** (`Đọc`, `Bỏ qua`, `Ý chính`, `Từ điển`, `Ghi chú của mình`) song song **Bài gốc** Markdown, đánh dấu `Đã nắm` để tự chuyển sang nguồn kế tiếp.
- **Ca Code Tối `21:15` (PC ở nhà `RAM <= 8GB`)**: Mở `Hôm nay` (tự chọn `Tối nay · Code` từ `18:00–04:59`), đọc dòng nhắc `Tiếp tục:` từ đêm qua, bấm `Bắt đầu code` để xem `Các bước`, bật đồng hồ `Gỡ bug 45′` (sống qua `F5`), và cuối buổi bấm `Xong buổi` chốt bậc làm chủ trong 30 giây.
- **Lưu trữ Offline-First & Đồng bộ Đa Thiết Bị**: Toàn bộ tiến độ lưu tức thì vào IndexedDB (`Dexie.js`), hỗ trợ `Xuất/Nhập JSON` và đồng bộ 2 chiều qua GitHub (`CnqC/dream-big-dream`) để Laptop, PC ở nhà và Mentor cùng nắm tiến độ.

## 3. Ba màn hình & Bộ công cụ nhanh
1. **Hôm nay (`cockpit`, cột đơn 680px)**: Điều hướng tuần & `Sức tuần` (`Bận 8–10h` / `Chuẩn 10–12h` / `Dồi dào 15–18h`), thanh `Tiếp tục`, thẻ tâm điểm `Việc tiếp theo` theo ca Đọc/Code, thẻ `Phản biện cuối tuần` (3 câu) và danh sách `Cả tuần`.
2. **Lộ trình (`skill-tree`, 960px)**: Mặc định xem **Danh sách** 5 chặng rõ ràng kèm `Cổng 1..5`; chuyển sang **Sơ đồ** mới tải React Flow với node gọn `180px` (tên bài ngắn + vạch bậc).
3. **Kho (`vault`, 960px)**: Tìm/lọc 36+ **Tài liệu** (kèm `+ Thêm` dán link cào qua GitHub Actions hoặc tự ghi chú Markdown), bảng 12 **Năng lực** có vạch mục tiêu & chỉnh tay `±0.5`, và danh mục **Xin việc** 22 mục (`Kỹ thuật` / `Hồ sơ`).
4. **4 Công cụ góc phải TopBar**: `Cất ý tưởng` (`<= 10s`, tự gắn cổng chặng hiện tại), `Gỡ bug 45′` (tự tạo gói hỏi Mentor khi hết giờ), `Đồng bộ` (GitHub 2 chiều + JSON) và chuyển giao diện `Sáng/Tối`.
