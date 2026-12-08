# 03 · Design System "Quiet Desk"

Mục tiêu: ít chữ, 1 điểm nhìn, nhẹ cho PC RAM ≤ 8GB. Token gốc: [`code/tokens.css`](code/tokens.css) (dán thay khối `:root` trong `src/index.css`). CSS tham chiếu từng component: [`prototype/proto.css`](prototype/proto.css).

## 1. Nguyên tắc (luật cứng)
1. **1 màn = 1 nút cam.** Mọi nút khác là viền hoặc link.
2. **Nhãn ≤ 3 từ.** Câu giải thích chỉ nằm trong accordion / sheet, không bao giờ ở màn chính.
3. **Không mã kỹ thuật ra UI**: `L0–L4`, `P0–P3`, `BOARD-0x`, `daytimeSlice` → luôn qua `ui-labels.ts`. Ngoại lệ: mã bài `B1-T01` mono mờ trong Task sheet, `v0.1` mono mờ cạnh tên chặng.
4. **Ngân sách chữ màn Hôm nay**: ≤ 60 từ nhìn thấy khi chưa cuộn (không tính tên bài/tài liệu).
5. **Màu chỉ mang nghĩa trạng thái**: xám = chưa, vàng = đang, xanh = đạt, đỏ = kẹt/lỗi, cam = hành động.
6. Không blur, không gradient, không bóng đổ đậm, không 3D, không ảnh nền, không emoji làm icon.
7. Chỉ animate `opacity`/`transform`, 120–200ms; `prefers-reduced-motion` → 0ms.

## 2. Màu
| Token | Sáng (ngày) | Tối (21:15) | Dùng cho |
|---|---|---|---|
| `--bg` | giấy ấm | than chì ấm | nền trang |
| `--surface` | trắng ngà | xám than nhạt | thẻ hero, sheet |
| `--sunken` | be nhạt | than tối | segmented, ô tuần, hover |
| `--fg` / `--fg-2` / `--fg-3` | 3 bậc chữ | 3 bậc chữ | tiêu đề / thân / meta |
| `--accent` | đất nung | cam sáng | **nút chính duy nhất**, tab active mobile, tuần hiện tại |
| `--ok` | xanh lá | xanh lá sáng | Tự code, Làm chủ, Đã nắm, xong chặng |
| `--doing` | vàng nghệ | vàng sáng | Hiểu ý, Theo mẫu, Lướt qua, đồng hồ bug |
| `--stuck` | đỏ gạch | đỏ sáng | Đang kẹt, lỗi đồng bộ, hết 45′ |
| `--empty` | xám vạch | xám vạch | Chưa học |

Tương phản: chữ `--fg`/`--fg-2` trên `--bg` đạt AA ở cả 2 theme; nút cam: chữ `--on-accent` (sáng: trắng · tối: than).

## 3. Chữ
- **2 font**: `Be Vietnam Pro` (mọi chữ) + `JetBrains Mono` (số, mã, thời gian). Bỏ `Newsreader` → bớt 1 request font.
- Thang 5 cỡ: `13` meta · `15` thân/hàng · `17` tiêu đề hàng/nút · `22` tiêu đề màn/sheet · `28` tên bài ở hero.
- Weight: 400 thân · 500 hàng/nhãn · 600 tiêu đề/nút. Không dùng chữ IN HOA kéo giãn.

## 4. Khoảng cách & bố cục
- Bội số 4: `4 8 12 16 24 32 48`. Khoảng giữa các khối trên Hôm nay = 24.
- Rộng nội dung: Hôm nay **680** (1 cột tập trung) · Lộ trình/Kho **960**.
- Breakpoint duy nhất: **768**. < 768: TabBar đáy, modal → bottom-sheet, drawer → toàn màn, Reader → 2 tab.
- Vùng chạm tối thiểu 44px; hàng danh sách 52px; nút chính 48px.
- Kiểm 3 khung: `1440×900`, `390×844`, `2400×1080`, `1440×1080` (ảnh trong `screenshots/`).

## 5. Component (tên = file React nên tạo)
| Component | Mô tả | Class mẫu |
|---|---|---|
| `TopBar` / `TabBar` | điều hướng 3 đích + 4 icon công cụ | `.topbar` `.tabbar` |
| `IconButton` | 44×44, tròn, có `aria-label`, chấm trạng thái tùy chọn | `.iconbtn` |
| `Button` | `primary` (cam, 48px) · `secondary` (viền) · `link` | `.btn` |
| `Segmented` | 2–3 lựa chọn loại trừ, `aria-pressed` | `.seg` |
| `Chip` | lọc/chọn nhanh 32px | `.chip` |
| `MasteryBar` | 4 vạch; `mini` cho danh sách; màu theo bậc (<3 vàng, ≥3 xanh) | `.mbar` |
| `StatusRing` | vòng 18px: rỗng / chấm vàng / đặc xanh có tick | `.ring` |
| `Row` | hàng 52px: ring · tên (ellipsis) · tag · phụ | `.row` |
| `Accordion` | `<details>` native, tiêu đề + đếm + chevron | `details.acc` |
| `Sheet` | 4 biến thể: `modal` · `drawer` · `full` · `pop`; scrim; Esc đóng; khóa cuộn nền; focus trap | `.sheet.*` |
| `Toast` | 1 dòng, đáy giữa, 1.8s, `role=status` | `#toast` |
| `ProgressBar` | 8px, xanh | `.pbar` |

Icon: `lucide-react`, nét `1.75`, 20px (16px trong hàng). Bộ dùng: `Home Map BookOpen Lightbulb Timer Cloud Moon Sun ChevronLeft/Right/Down X Check Code Lock Unlock Search Plus Copy Flag Undo2 Eye SkipForward`.

## 6. Hiệu năng (PC RAM ≤ 8GB)
- `React.lazy` cho: `SkillTreeCanvas` (React Flow), `SourceSplitReaderModal`, `AddSourceSheet`, `GitHubSyncSheet`.
- Không render 36 bài markdown cùng lúc; Reader chỉ parse nguồn đang mở.
- Không `backdrop-filter`, không `box-shadow` động, không animation lặp vô hạn.
- Mục tiêu: bundle JS ban đầu (không tính chunk lazy) nhỏ hơn bản hiện tại; Lighthouse Performance ≥ 90 trên mobile.
