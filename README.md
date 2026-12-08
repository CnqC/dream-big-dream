# DreamBigDream — AI Agent Engineering Learning OS (24 Weeks)

> **Live Web App:** `https://cnqc.github.io/dream-big-dream/`  
> **Specialization:** `AI Agent Engineering · Stateful Workflows · MCP · Harness Engineering · Production Evaluation`  
> **Core Project:** `Personal Workforce – AI Work Assistant (v0.1 → v1.0)`

Hệ thống quản trị học tập & tài liệu kỹ thuật xuyên suốt **24 tuần (5 Boards · 40 Tasks · 5 Gate Milestones)** phục vụ lộ trình chuyển đổi sang **AI Agent Engineer**, tối ưu riêng cho quy trình học trên 2 thiết bị cá nhân (**Laptop cá nhân ban ngày ↔ PC cấu hình nhẹ `<= 8GB RAM` buổi tối**) và kết nối trực tiếp với **AI Mentor qua Git**.

---

## 1. Tính năng cốt lõi của Learning OS Web App

1. **Bản đồ Lộ trình Tương tác (`Skill-Tree 2D Graph`)**:
   - Trực quan hóa `5 Boards → 5 Cổng Gate (M1..M5) → 40 Tasks (B1-T01..B5-T08)` cùng mạng lưới phụ thuộc (`Dependencies`).
   - Mỗi Node đính trực tiếp **các nguồn tài liệu chính thức đã cào sạch** và huy hiệu mức độ làm chủ thực tế (`L0 → L4`).
2. **Buồng lái Thực thi 24 Tuần (`Weekly Cockpit`)**:
   - Tách bạch **Ca Đọc & Thiết Kế Ban Ngày** và **Ca Deep Work Gõ Code (`21:15–23:00` & Cuối tuần)**.
   - Công tắc co giãn quỹ giờ tuần (`8–10h Tuần Bận` / `10–12h Chuẩn` / `15–18h Tối ưu`) tự động giữ chặt các Task `[P0]` cốt lõi khi lịch làm việc bận đột xuất.
   - Phòng phản biện cuối tuần với **72 câu hỏi `Reverse Grill`** chống học vẹt.
3. **Kho Nguồn Tài Liệu Đã Cào & Trình Đọc `Split-Reader` Song Ngữ**:
   - Tích hợp sẵn **36+ nguồn Official Docs** (Python 3.12, `uv`, FastAPI, Pydantic v2, PostgreSQL/Neon, `pgvector`, OpenAI, Anthropic, `LangGraph v1.2`, `FastMCP v2`, `DeepEval`, `Langfuse`, Docker) kèm *Bản đồ đọc dẫn đường Tiếng Việt*, *Từ khóa EN–VI* và *Trích đoạn Markdown/Code mẫu sạch*.
   - **Cloud Python Scraper (`0MB RAM` cục bộ)**: Kích hoạt GitHub Actions workflow `.github/workflows/scrape-source.yml` ngay từ giao diện Web để cào bất kỳ bài viết kỹ thuật mới nào sang Markdown sạch và đính thẳng vào Node lộ trình.
4. **Đánh dấu Chất lượng Học thực chất & 4 Chốt chặn Chống đứt mạch**:
   - Chấm mức làm chủ 5 bậc (`L0 Chưa học` → `L1 Đọc hiểu` → `L2 Cần gợi ý` → `L3 Tự gõ tay 100%` → `L4 Vượt Twist & Giải thích được`), gắn nhãn cảm giác (`Chắc tay / Cần ôn / Đang kẹt`), lưu bằng chứng `pytest`/commit và lỗi đã vấp.
   - Tích hợp thanh `Resume Breadcrumb`, đồng hồ gỡ bug **`45-Minute Timebox`** (tự sinh gói câu hỏi gửi AI Mentor không giải hộ) và ngăn **`Idea Parking Lot`**.
5. **Đồng bộ 2 chiều `Offline-First (Dexie IndexedDB) ↔ GitHub Repo`**:
   - Mở tức thì kể cả khi mất mạng; hợp nhất theo dấu thời gian từng bản ghi giữa Laptop và PC nhà thông qua GitHub Contents API (`public/data/learning-state.json`).

---

## 2. Cấu trúc Hệ thống Tài liệu Master Roadmap (`SECTION A → K`)

- [`00-MASTER-ROADMAP.md`](./00-MASTER-ROADMAP.md) — Đánh giá điểm xuất phát, Tổng quan 24 tuần, Quyết định Tech Stack `< 250MB RAM` & Phân biệt 6 thực thể cốt lõi (`Tool · Agent · Orchestrator · Harness · Framework · Runtime`).
- [`boards/BOARD-01-02-Foundation-and-LLM-RAG.md`](./boards/BOARD-01-02-Foundation-and-LLM-RAG.md) — Đặc tả Board 01 (`v0.1`) & Board 02 (`v0.2`).
- [`boards/BOARD-03-Single-Agent-v0.3.md`](./boards/BOARD-03-Single-Agent-v0.3.md) — Đặc tả Board 03 (`v0.3`: Pure Python Loop → `LangGraph` + `interrupt()` HITL).
- [`boards/BOARD-04-05-MultiAgent-Harness-and-Production.md`](./boards/BOARD-04-05-MultiAgent-Harness-and-Production.md) — Đặc tả Board 04 (`v0.4`: Multi-Agent Supervisor, `FastMCP`, 14 thành phần `ExecutionHarness`) & Board 05 (`v1.0`: `DeepEval`, `Langfuse`, Security, Docker Cloud Deploy).
- [`01-WEEKLY-PLAN-24-WEEKS.md`](./01-WEEKLY-PLAN-24-WEEKS.md) — Kế hoạch chi tiết từng tuần (Tuần 01 → Tuần 24).
- [`02-PROJECT-ARCHITECTURE-AND-BUSINESS.md`](./02-PROJECT-ARCHITECTURE-AND-BUSINESS.md) — Kiến trúc kỹ thuật `Personal Workforce v0.1 → v1.0` & 5 nhóm ứng dụng doanh nghiệp thực tế.
- [`03-COMPETENCY-PORTFOLIO-AND-CAREER.md`](./03-COMPETENCY-PORTFOLIO-AND-CAREER.md) — Ma trận 12 năng lực, Bộ câu hỏi phỏng vấn Junior & Đối chiếu JD thực tế tại TP.HCM.
- [`04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md`](./04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md) — Kế hoạch hành động 7 ngày đầu tiên & Bảng điều khiển tiến độ.

---

## 3. Chạy & Kiểm thử Cục bộ

```bash
npm install
npm run typecheck
npm test
npm run dev
```

Chạy thử trình cào nguồn tài liệu bằng Python 3.12 (chỉ dùng thư viện chuẩn, `0` dependency ngoài):

```bash
python scripts/scrape_source.py --url "https://fastapi.tiangolo.com/async/" --title "FastAPI Async & Concurrency" --board-id "BOARD-01" --task-id "B1-T04" --week 2
```
