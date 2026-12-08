# DESIGN.md — Editorial Technical Workbench

## 1. Surface Mode & Visual World
- **Primary Mode**: `Operate` + `Read` (App workbench kết hợp trình đọc tài liệu kỹ thuật sâu).
- **Visual Direction**: **Editorial Technical Workbench** — lấy cảm hứng từ bàn biên tập sách kỹ thuật của O'Reilly / Stripe Press kết hợp bảng mạch kỹ sư chính xác.
- **Hai chế độ ánh sáng theo ngữ cảnh thật**:
  - **Day Paper (`data-theme="light"`)**: Giấy ấm dịu mắt (`oklch(0.976 0.009 78)`) chống chói khi đọc tài liệu dài ban ngày trên Laptop.
  - **Night Graphite (`data-theme="dark"`)**: Than chì ấm (`oklch(0.185 0.012 68)`) giảm mỏi mắt cho ca gõ code `21:15–23:00` trên PC ở nhà.

## 2. Typography (100% hỗ trợ tiếng Việt có dấu)
- **Display / Section Headings**: `Newsreader` (serif biên tập đĩnh đạc, rõ phân cấp).
- **UI & Body Reading**: `Be Vietnam Pro` (thiết kế gốc cho dấu tiếng Việt, độ rộng đoạn đọc `60ch–72ch`).
- **Code, Task IDs, Timers & Metrics**: `JetBrains Mono` (`tabular-nums` cho mọi con số).

## 3. Anti-Slop Hard Bans (Không khoan nhượng)
- 100% màu và font khai báo qua CSS Tokens ở `:root` và `[data-theme="dark"]`; không dùng mã màu cứng ngoài khối token.
- Không gradient tím-xanh, không chữ gradient, không `card-inside-card`, không `border-left` > `1px`, không emoji làm icon (100% `lucide-react` nét `1.75`).
- Không dùng eyebrow/kicker chữ hoa kéo giãn (`uppercase tracking-wider`) phía trên tiêu đề.
- Không dùng `transition: all`, chỉ chuyển động `transform` và `opacity` tôn trọng `prefers-reduced-motion: reduce`.
