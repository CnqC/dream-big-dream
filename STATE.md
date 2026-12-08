# STATE.md — DreamBigDream Learning OS

## Trạng thái hiện tại
- **Chế độ**: Luồng A (`Greenfield Web App + GitHub Actions CI/CD`)
- **Mục tiêu**: Xây dựng & xuất bản Web App `https://cnqc.github.io/dream-big-dream/` theo dõi lộ trình 24 tuần AI Agent Engineering, tích hợp Skill-Tree 40 Tasks, Buồng lái 24 tuần, Split-Reader 36 nguồn đã cào sạch, GitHub Sync 2 chiều và GitHub Actions Cloud Python Scraper.

## Hàng đợi Lát cắt
- [x] `SLICE-01`: Khóa `PRODUCT.md`, `DESIGN.md`, `.unslop-anything/chart.md`, cấu hình Vite/TS/Vitest và Shared `Zod` Schemas (`src/schemas/learning.schema.ts`).
- [x] `SLICE-02`: Biên dịch dữ liệu đầy đủ 5 Boards · 40 Tasks · 24 Tuần · 12 Năng lực + Cào thực tế 36 nguồn tài liệu chính thức vào `src/data/` & `public/data/` + Script Python `scripts/scrape_source.py` & GitHub Actions `.github/workflows/`.
- [x] `SLICE-03`: Xây dựng tầng lưu trữ Offline-first `Dexie` + `Zustand` Store + Bộ đồng bộ 2 chiều GitHub REST API (`src/db/`, `src/lib/`, `src/stores/`) + 10/10 Unit Tests `Vitest`.
- [x] `SLICE-04`: Xây dựng Giao diện Editorial Technical Workbench (3 Góc nhìn: Skill-Tree `@xyflow/react`, Buồng lái 24 Tuần, Ma trận Năng lực & Kho Source Split-Reader + 3 Công cụ Chống đứt mạch) — đạt `0` lỗi trên cả `Impeccable` (62 rules) và `unslop-anything` (37 rules).
- [x] `SLICE-05`: Quét bảo mật `safe-anything` đạt `0` findings (58 files, 251 packages), kiểm chứng ảnh chụp Desktop & Mobile (Light/Dark), xuất bản CI/CD lên `https://cnqc.github.io/dream-big-dream/`.
