# MASTER ROADMAP: CHUYỂN ĐỔI NGHỀ NGHIỆP SANG AI AGENT ENGINEERING (6 THÁNG / 24 TUẦN)
> **Chương trình Đào tạo Kỹ sư Thực chiến Cá nhân hóa (2026–2027)**
> **Định hướng chuyên sâu:** `AI Agent Engineering / Agentic Systems & Workflow Automation`
> **Sản phẩm xuyên suốt:** `Personal Workforce – AI Work Assistant (v0.1 → v1.0)`

---

## BẢN ĐỒ ĐIỀU HƯỚNG TOÀN HỆ THỐNG (`SECTION A → SECTION K`)

Toàn bộ chương trình đào tạo 11 phần theo yêu cầu tại [Prompt về mong muốn.txt](./Prompt%20về%20mong%20muốn.txt) được tổ chức thành hệ thống tài liệu kỹ thuật sống ngay trong workspace này để theo dõi và nghiệm thu xuyên suốt 24 tuần:

| Thứ tự | Hạng mục (Required Final Output) | Tài liệu chứa nội dung đầy đủ |
|---|---|---|
| **Hồ sơ gốc** | Chân dung Học viên (từ `/grill-me`) & 4 Cơ chế Chống Đứt Mạch | Ngay tại file này ([Mục 0](#0-hồ-sơ-cá-nhân-đã-hiệu-chuẩn--4-cơ-chế-chống-đứt-mạch)) |
| **SECTION A** | **Career Assessment** (Điểm xuất phát, Định vị, Khoảng trống, Mục tiêu 6 tháng) | Ngay tại file này ([Section A](#section-a--career-assessment-đánh-giá-điểm-xuất-phát--định-vị-nghề-nghiệp)) |
| **SECTION B** | **Master Roadmap** (Tổng quan 24 tuần, 5 Boards, Versions, 3 Mức giờ học, Milestones) | Ngay tại file này ([Section B](#section-b--master-roadmap-tổng-quan-24-tuần--5-boards)) |
| **SECTION C** | **Board Specifications** (Đặc tả 5 Boards × 16 mục chuẩn + Task Cards 12 trường) | • [BOARD 01 (Tuần 1–4 · v0.1) & BOARD 02 (Tuần 5–8 · v0.2)](./boards/BOARD-01-02-Foundation-and-LLM-RAG.md)<br>• [BOARD 03 (Tuần 9–13 · v0.3)](./boards/BOARD-03-Single-Agent-v0.3.md)<br>• [BOARD 04 (Tuần 14–18 · v0.4) & BOARD 05 (Tuần 19–24 · v1.0)](./boards/BOARD-04-05-MultiAgent-Harness-and-Production.md) |
| **SECTION D** | **Weekly Learning Plan** (Kế hoạch chi tiết Tuần 01 → Tuần 24 × 8 mục/tuần) | [01-WEEKLY-PLAN-24-WEEKS.md](./01-WEEKLY-PLAN-24-WEEKS.md) |
| **SECTION E** | **Technology Stack** (Kiến trúc siêu nhẹ cho `RAM <= 8GB`, Trade-offs, 6 Khái niệm lõi) | Ngay tại file này ([Section E](#section-e--technology-stack--ranh-giới-khái-niệm-kỹ-thuật)) |
| **SECTION F** | **Project Architecture** (`Personal Workforce` v0.1 → v1.0 + Dự án phụ Unity AI) | [02-PROJECT-ARCHITECTURE-AND-BUSINESS.md](./02-PROJECT-ARCHITECTURE-AND-BUSINESS.md) |
| **SECTION G** | **Practical Business Applications** (5 Lĩnh vực A..E × 7 Phân tích + Khung chuyển đổi) | [02-PROJECT-ARCHITECTURE-AND-BUSINESS.md](./02-PROJECT-ARCHITECTURE-AND-BUSINESS.md) |
| **SECTION H** | **Competency Matrix** (12 Nhóm năng lực × Level 0→4, Bằng chứng & Nghiệm thu) | [03-COMPETENCY-PORTFOLIO-AND-CAREER.md](./03-COMPETENCY-PORTFOLIO-AND-CAREER.md) |
| **SECTION I** | **Portfolio & Job Readiness** (Checklist, Phỏng vấn Junior, Phân tích JD TP.HCM thật) | [03-COMPETENCY-PORTFOLIO-AND-CAREER.md](./03-COMPETENCY-PORTFOLIO-AND-CAREER.md) |
| **SECTION J** | **2027–2029 Career Development** (Lộ trình Junior → Production → Systems Engineer) | [03-COMPETENCY-PORTFOLIO-AND-CAREER.md](./03-COMPETENCY-PORTFOLIO-AND-CAREER.md) |
| **SECTION K** | **Immediate Action Plan (7 Ngày Đầu)** & **Bảng Theo Dõi Tiến Độ (`PART 16`)** | [04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md](./04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md) & [IDEA-PARKING-LOT.md](./IDEA-PARKING-LOT.md) |

---

## 0. HỒ SƠ CÁ NHÂN ĐÃ HIỆU CHUẨN & 4 CƠ CHẾ CHỐNG ĐỨT MẠCH

### 0.1. Sự thật đầu vào (Synthesized từ phỏng vấn `/grill-me`)
1. **Công việc & Lịch sinh hoạt thực tế**:
   - Đang làm toàn thời gian (**09:30 – 18:00**) ở vị trí **Game Publisher & Quản lý hệ thống Account** tại công ty game; cần giữ thu nhập ổn định xuyên suốt 6 tháng học chuyển ngành.
   - **Lợi thế vàng về thời gian**: Trong khung 09:30 – 18:00 có nhiều khoảng trống xen kẽ rất thuận tiện để đọc tài liệu có dẫn đường, phân tích kiến trúc và thiết kế bài tập.
   - **Kỷ luật sinh hoạt tốt**: Tập thể dục đều đặn **2 giờ/ngày** sau giờ làm, ngủ **00:00 – 07:00**. Khung giờ vàng cho Deep Work gõ code buổi tối là **~21:15 – 23:30** kết hợp hai ngày cuối tuần → Quỹ giờ bền vững đạt **14–18 giờ/tuần** (vẫn có phương án co về 8–10h hoặc 10–12h khi tuần nào công việc phát sinh bận đột xuất).
2. **Xuất phát điểm Học vấn & Kỹ thuật**:
   - **Bằng cấp**: Xuất thân **trái ngành (không có bằng Đại học CNTT chính quy)**.
   - **Trải nghiệm thực tế**: Từng học/làm việc với **Unity / C#** (quen khái niệm OOP, Component, Event-driven, Game Loop), từng chạm nhẹ Golang/Gin/PostgreSQL/Docker/REST API ở mức sơ khởi. Đặc biệt, đã **trực tiếp dùng AI giải quyết việc thật hàng ngày** cho *Sản xuất nội dung – Media – Bản địa hóa (Localization) – Quản lý dự án & tài liệu*.
   - **Khoảng trống cốt lõi cần lấp**: Công việc hiện tại ít tự gõ code phức tạp hàng ngày; thời gian qua dùng AI Coding hỗ trợ nhiều nên **tư duy tổng thể/ý tưởng đi rất nhanh nhưng cơ tay tự code từ trang trắng (Python, cấu trúc dữ liệu, OOP, SQL, HTTP Backend) còn yếu**.
3. **Năng lực Tiếng Anh**:
   - Quen thuật ngữ kỹ thuật ngắn, nhưng đọc tài liệu tiếng Anh dài dễ chậm/ngợp; chưa tự tin phỏng vấn tiếng Anh → Mọi tài liệu học bắt buộc kèm **Guided Reading Pointer (Bản đồ đọc dẫn đường song ngữ)** và ưu tiên nhóm công ty phỏng vấn tiếng Việt tại TP.HCM ở chặng đầu.
4. **Ràng buộc Phần cứng (`CRITICAL CONSTRAINT`)**:
   - Máy tính có **`RAM <= 8GB`**, chạy nhiều container Docker nặng cục bộ sẽ gây treo/đơ máy → Toàn bộ chương trình được thiết kế theo **Kiến trúc Thực hành Siêu Nhẹ (`< 250MB RAM cục bộ`)** sử dụng `uv` + Serverless Cloud PostgreSQL (`Neon` / `Supabase` Free Tier có sẵn `pgvector`) + `Langfuse Cloud Free`, chỉ đóng gói Single-Container Docker gọn nhẹ và deploy Cloud ở chặng cuối.

### 0.2. Bốn Cơ Chế Chống Đứt Mạch (Khắc phục trực diện 4 bẫy tâm lý cá nhân)
Bạn đã xác nhận gặp cả 4 rào cản khi tự học trước đây. Từ hôm nay, quy trình Mentor–Mentee khóa chặt 4 chốt chặn sau:
1. **Chống bẫy "Shiny Object / Nghĩ kiến trúc quá to" → Quy tắc `IDEA-PARKING-LOT.md` + Kỷ luật Tự Gõ Tay 100% (Board 01–03)**:
   - Ở **Board 01, 02, 03**: **TẮT toàn bộ AI Autocomplete / Copilot / Agent sinh code hộ** trong trình soạn thảo. AI chỉ được dùng ở vai trò Mentor giảng bài, gợi ý lỗi và review code bạn tự viết.
   - Bất kỳ công cụ AI mới hay ý tưởng Multi-Agent hoành tráng nào nảy ra khi đang học Python/SQL/FastAPI đều phải ghi vào [IDEA-PARKING-LOT.md](./IDEA-PARKING-LOT.md) trong 2 dòng rồi quay lại làm đúng Task `P0` hiện tại.
2. **Chống bẫy "Đọc thấy hiểu nhưng tự làm lại quên" → Cổng `Reverse Grill & Twist Challenge`**:
   - Không có Task nào được đánh dấu `DONE` chỉ vì code chạy ra kết quả. Khi bạn nộp code, Mentor sẽ hỏi 2–3 câu truy vấn ngược (*"Tại sao dùng kiểu dữ liệu này? Nếu API trả lỗi 429 hoặc trường JSON bị thiếu thì dòng nào vỡ?"*) + yêu cầu bạn tự sửa nóng 1 biến thể nhỏ (*Twist*) trong 15 phút.
3. **Chống bẫy "Kẹt bug/môi trường một mình gây tụt hứng" → Quy tắc `45-Minute Timebox`**:
   - Khi gặp lỗi, bạn tự đọc Traceback và gỡ trong tối đa **30–45 phút**. Quá phút 45 chưa ra, **bắt buộc dừng loay hoay** và gửi ngay `Traceback + giả thuyết của bạn + những gì đã thử` cho Mentor để nhận **Gợi ý định hướng (Hint)** — tuyệt đối không để 1 lỗi cấu hình đốt mất cả buổi tối.
4. **Chống bẫy "Bận việc đột xuất làm đứt nhịp" → Chia nhỏ `Micro-Slice 45–90 Phút` & `Resume Breadcrumb`**:
   - Mọi Task đều tách riêng **Phần Đọc/Thiết kế ban ngày (30–45p tại công ty)** và **Phần Gõ Code buổi tối (60–90p tại nhà)**. Cuối mỗi buổi tối, ghi đúng 1 dòng *"Việc đầu tiên làm trong 15 phút khi mở máy buổi sau"* vào [04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md](./04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md).

---

## SECTION A – CAREER ASSESSMENT (ĐÁNH GIÁ ĐIỂM XUẤT PHÁT & ĐỊNH VỊ NGHỀ NGHIỆP)

### A.1. Đánh giá trung thực điểm xuất phát (Baseline Audit)

| Trụ cột | Điểm mạnh thực có (Assets) | Điểm yếu / Khoảng trống (Gaps) | Ý nghĩa với lộ trình 6 tháng |
|---|---|---|---|
| **Tư duy Hệ thống & Quy trình** | Đã vận hành quy trình thực tế (Publishing, Quản lý đa Account, Media, Bản địa hóa tài liệu) và hiểu khái niệm Sub-agent/Harness từ sớm. | Dễ nghĩ ở tầng trừu tượng quá cao trong khi chưa tự tay xây tầng dữ liệu và xử lý lỗi bên dưới. | Lợi thế lớn ở Board 03–05 và khi phỏng vấn giải quyết bài toán doanh nghiệp; cần ép sát đất ở Board 01–02. |
| **Kỹ năng Lập trình Cốt lõi** | Từng học/làm Unity C#, không sợ màn hình code, hiểu khái niệm biến, hàm, class, event, state. | Ít code tay phức tạp hàng ngày; Python mới gần như từ đầu; dễ bị lệ thuộc AI sinh code. | Phải dành trọn Tuần 1–2 rèn cơ tay Python thuần (Data Structures, OOP, Type Hints, Exception, `pytest`) trước khi chạm Web/LLM. |
| **Backend & Database** | Từng nghe qua REST API, Postgres, Docker. | **Chưa có nền tảng thực chiến** (xem như Level 0.5): chưa vững HTTP lifecycle, SQL JOIN/Index/Transaction, Schema migration. | Xây lại từ gốc ở Board 01 vừa đủ chuẩn nuôi sống ứng dụng AI Agent (không sa đà làm DBA hay Microservices phức tạp). |
| **Hồ sơ Bằng cấp & Ngoại ngữ** | Kinh nghiệm đi làm thật, hiểu áp lực vận hành sản phẩm & KPI kinh doanh. | **Trái ngành (không bằng CNTT)**; tiếng Anh đọc dài còn chậm, chưa tự tin phỏng vấn tiếng Anh. | Không thể rải CV kiểu sinh viên CNTT đại trà; phải đánh bằng **Portfolio có số liệu thật + Kiến trúc chuẩn Production** vào đúng ngách công ty. |

### A.2. Định vị nghề nghiệp mục tiêu (Target Positioning)
Bạn **KHÔNG** định vị mình là *"Fresher học lướt khóa AI 6 tháng để đi train model"*, mà định vị là:
> **Junior AI Agent & Application Engineer (Operations & Workflow Automation Focus)** — Kỹ sư phát triển ứng dụng LLM/Agent có khả năng xây dựng trọn luồng từ Backend (`FastAPI` + `PostgreSQL/pgvector`), tích hợp tri thức (`RAG`), thiết kế `Stateful Agent / Multi-Agent` (`LangGraph` + `MCP`) có lớp kiểm soát thực thi (`Harness`, `Human-in-the-loop`, `Evaluation`), kết hợp kinh nghiệm thực chiến trong việc chuyển hóa các quy trình vận hành – tài liệu – nội dung phức tạp thành hệ thống tự động hóa tin cậy.

**Các chức danh JD phù hợp để ứng tuyển tại TP.HCM** *(xếp theo xác suất vượt vòng CV cao nhất cho hồ sơ của bạn)*:
1. **AI Automation Engineer / AI Workflow Engineer** *(Rất khớp — trọng dụng khả năng biến quy trình nghiệp vụ thành code Python + LLM + Tool/API + Agent)*.
2. **AI Application Engineer / Junior Generative AI Engineer** *(Phổ biến nhất tại các công ty Product, Startup, SME chuyển đổi số tại TP.HCM)*.
3. **AI Agent Developer / Agentic AI Engineer (Junior/Entry)** *(Đang tăng nhanh trên ITviec/LinkedIn TP.HCM như NEXLAB, Kobo Asia, các Tech/Media Studio)*.
4. **AI Solutions Engineer (Technical)** *(Rất hợp với thế mạnh hiểu nghiệp vụ + tự code bản chạy thật tích hợp cho khách hàng/nội bộ)*.

### A.3. Mục tiêu khả thi sau 6 tháng vs. Thực tế thị trường (Không ảo tưởng)
- **Những gì bạn CHẮC CHẮN ĐẠT ĐƯỢC nếu hoàn thành đúng chuẩn nghiệm thu 5 Boards**:
  1. Tự tay viết (không mù quáng copy AI) ứng dụng Backend `FastAPI` + `Pydantic v2` + `PostgreSQL/pgvector` có cấu trúc phân lớp sạch, bắt lỗi chặt và có `pytest`.
  2. Tích hợp LLM API chủ động: kiểm soát Structured Output, Function/Tool Calling, Streaming, tính toán token/cost và xây pipeline `RAG` có trích dẫn nguồn + đo chất lượng truy xuất.
  3. Tự code được `Agent Loop` bằng Python thuần để hiểu tận gốc cơ chế hoạt động, sau đó triển khai `Single Agent` & `Multi-Agent Supervisor` bằng `LangGraph`, tách biệt `MCP Server` dùng chung.
  4. Thiết kế được lớp `Harness` cơ bản (phân quyền tool, giới hạn đường dẫn file, pre/post hooks, checkpoint đóng băng chờ `Human Approval`, retry/fallback, audit log) và bộ `Evaluation` tự động trên tập dữ liệu thật.
  5. Đóng gói container Docker, deploy bản chạy sống lên Cloud và bảo vệ trôi chảy từng quyết định thiết kế trong buổi phỏng vấn kỹ thuật tiếng Việt.
- **Những khoảng trống VẪN CÒN sau 6 tháng (và cách ứng phó trung thực)**:
  1. *Không có bằng CNTT & chưa có 2 năm kinh nghiệm Software Engineer thuần*: Một số tập đoàn Outsourcing lớn hoặc ngân hàng có bộ lọc HR tự động sẽ loại CV từ vòng gửi xe. **Cách vượt**: Tập trung 80% đạn dược vào Startup AI, công ty Product Việt Nam, Tech/Game/Media Studio, Agency chuyển đổi AI, SME — gửi kèm **Link Live Demo + Video 3 phút quay kiến trúc & kết quả Evaluation thật** trực tiếp cho Tech Lead / Founder trên LinkedIn & ITviec.
  2. *Không chuyên sâu Distributed Systems tải cao (10,000 RPS), Kubernetes hay Fine-tuning/Training Deep Learning*: Khi phỏng vấn, nói thẳng ranh giới kỹ thuật của mình — nhà tuyển dụng Junior đánh giá rất cao người biết rõ mình biết gì và chưa biết gì.
  3. *Giao tiếp phỏng vấn tiếng Anh*: Chặng 6 tháng đầu nhắm công ty phỏng vấn tiếng Việt tại TP.HCM; giai đoạn 2027 nâng tiếng Anh nói để mở khóa nhóm FDI/Global.

---

## SECTION B – MASTER ROADMAP (TỔNG QUAN 24 TUẦN & 5 BOARDS)

### B.1. Kiến trúc Tiến hóa 5 Boards × 5 Phiên bản Sản phẩm (`Personal Workforce`)

```mermaid
flowchart LR
    B1["BOARD 01 (Tuần 1-4)<br/>Programming & Backend<br/>📦 Personal Workforce v0.1<br/>(Python + FastAPI + Postgres)"] --> B2["BOARD 02 (Tuần 5-8)<br/>LLM & RAG Engineering<br/>📦 Personal Workforce v0.2<br/>(Structured LLM + Tool + pgvector RAG)"]
    B2 --> B3["BOARD 03 (Tuần 9-13)<br/>Single Agent Engineering<br/>📦 Personal Workforce v0.3<br/>(Pure Python Loop → LangGraph + HITL)"]
    B3 --> B4["BOARD 04 (Tuần 14-18)<br/>Multi-Agent, MCP & Harness<br/>📦 Personal Workforce v0.4<br/>(Supervisor + FastMCP + Harness Guardrails)"]
    B4 --> B5["BOARD 05 (Tuần 19-24)<br/>Eval, Production & Portfolio<br/>📦 Personal Workforce v1.0<br/>(Eval Suite + Langfuse + Docker Deploy + CV)"]
```

### B.2. Bảng Tổng quan Lộ trình, Phụ thuộc (Dependencies) & Cột mốc Nghiệm thu (Milestones)

| Board | Tuần | Phiên bản | Trọng tâm Năng lực Cốt lõi | Điều kiện tiên quyết (Dependencies) | Cột mốc Nghiệm thu Cứng (Gate Milestone) |
|---|---|---|---|---|---|
| **BOARD 01**<br>Programming & Backend Foundation | Tuần 1–4<br>*(4 tuần)* | **`v0.1`** | Python cốt lõi (Data Structures, OOP, Type Hints, Async), HTTP/REST, SQL & PostgreSQL (Neon), FastAPI CRUD, `pytest` cơ bản. *(100% gõ tay)* | Không (Bắt đầu từ gốc) | **Gate M1 (Cuối Tuần 4)**: Tự code & giải thích trọn vẹn `Task & Workspace REST API v0.1` nối Postgres thật, có Migration, Auth API Key cơ bản và >= 10 `pytest` pass. |
| **BOARD 02**<br>LLM Application & RAG Engineering | Tuần 5–8<br>*(4 tuần)* | **`v0.2`** | Token/Context, Prompting kỹ thuật, Structured Output (Pydantic), Tool Calling cơ bản, Streaming, Chunking, Embeddings, `pgvector` Hybrid/Vector RAG + Citation. *(100% gõ tay)* | Đạt Gate M1 (nắm chắc FastAPI, Pydantic, SQL JOIN/Index, Async) | **Gate M2 (Cuối Tuần 8)**: Nâng cấp lên `AI Task & Knowledge Assistant v0.2` — nạp tài liệu SOP/Bản địa hóa thật vào `pgvector`, hỏi đáp trích dẫn đúng đoạn nguồn và tự gọi tool tạo/cập nhật Task trong DB. |
| **BOARD 03**<br>AI Agent Engineering | Tuần 9–13<br>*(5 tuần)* | **`v0.3`** | Phân biệt Workflow vs Agent; tự code `Agent Loop` bằng Python thuần → chuyển lên `LangGraph` (`StateGraph`, Planning, Task Decomposition, Memory/Checkpointer, `interrupt` chờ Human Approval). *(100% gõ tay)* | Đạt Gate M2 (nắm chắc Tool Calling, State JSON, Postgres persistence) | **Gate M3 (Cuối Tuần 13)**: `Personal Work Agent v0.3` nhận yêu cầu nhiều bước, tự lập kế hoạch, gọi chuỗi tools, lưu Checkpoint vào Postgres, tạm dừng xin phép người dùng trước hành động ghi/xóa nhạy cảm rồi chạy tiếp. |
| **BOARD 04**<br>Multi-Agent, MCP & Harness Engineering | Tuần 14–18<br>*(5 tuần)* | **`v0.4`** | Supervisor Multi-Agent (Research, Analyst, Planner, Executor, Reviewer), xây `MCP Server` (`FastMCP`) chuẩn hóa tools/resources, thiết kế lớp **Harness** (Permissions, Sandboxing, Hooks, Retry/Recovery, Audit Log). *(Mở khóa dùng AI hỗ trợ viết boilerplate dưới sự kiểm soát của bạn)* | Đạt Gate M3 (hiểu sâu Single Agent Loop & LangGraph State; cấm nhảy cóc!) | **Gate M4 (Cuối Tuần 18)**: `Personal Workforce v0.4` phối hợp đa Agent qua Supervisor, kết nối `MCP Server` tách rời, có lớp `Harness` chặn truy cập trái phép, ghi log toàn bộ vòng đời và phục hồi khi 1 sub-agent/tool lỗi. |
| **BOARD 05**<br>Evaluation, Production & Job Portfolio | Tuần 19–24<br>*(6 tuần)* | **`v1.0`** | Golden Dataset, Agent & RAG Evaluation (`DeepEval` + Custom Deterministic Eval), Tracing & Cost (`Langfuse Cloud`), Prompt Injection Defense, Single-Container `Docker` + Cloud Deploy, Tài liệu kiến trúc, Demo Video, Mock Interview & Rải CV TP.HCM. | Đạt Gate M4 (hệ thống v0.4 chạy hoàn chỉnh đầu-cuối) | **Gate M5 (Cuối Tuần 24)**: `Personal Workforce v1.0` chạy live trên Cloud, có Báo cáo Evaluation định lượng (Accuracy, Latency, $/task), GitHub chuẩn chỉnh, Video Demo 3–5 phút và bộ CV sẵn sàng ứng tuyển. |

### B.3. Cơ chế Co Giãn 3 Mức Thời Lượng Học Hàng Tuần & Lịch Mẫu Cá Nhân Hóa

Vì công việc Game Publisher có những tuần bình thường (nhiều khoảng trống ban ngày) và những tuần cao điểm (ra mắt sự kiện/chiến dịch), mỗi tuần học được thiết kế với nhãn ưu tiên **`P0` (Bắt buộc) · `P1` (Quan trọng) · `P2` (Có thể hoãn) · `P3` (Tùy chọn)**:

| Chế độ Tuần | Tổng giờ/tuần | Khi nào áp dụng | Phạm vi Task thực hiện | Cách bảo vệ mục tiêu 6 tháng |
|---|---|---|---|---|
| **Mức Khẩn Cấp (`8–10h/tuần`)** | ~8–10 giờ | Tuần công ty chạy sự kiện lớn / bận đột xuất | **Chỉ làm `P0`**: 2h đọc dẫn đường giờ nghỉ + 3 buổi tối × 1.5h + 3.5h cuối tuần. | Giữ mạch code không đứt quá 48h; dồn các bài `P1` sang tuần sau hoặc cắt giảm tính năng phụ (giữ nguyên cốt lõi kiến trúc). |
| **Mức Cơ Sở Chuẩn (`10–12h/tuần`)** | ~11–12 giờ | Nhịp tiêu chuẩn an toàn | **Làm `100% P0` + `50% P1`**: 3h khung đọc ban ngày trên Laptop + 3–4 buổi tối × 1.5h + 4h cuối tuần. | Hoàn thành đúng hạn toàn bộ 5 Boards từ `v0.1 → v1.0` với đầy đủ tiêu chuẩn ứng tuyển Junior. |
| **Mức Tối Ưu Của Bạn (`15–18h/tuần`)** *(Baseline khuyến nghị)* | ~15–18 giờ | Tuần làm việc 9h30–18h bình thường | **Làm `100% P0` + `100% P1` + một phần `P2`**: 4–5h Ca Đọc & Thiết Kế Ban Ngày (Laptop) + 4 buổi tối × 1.75h + 6h cuối tuần. | Dư biên độ an toàn để đào sâu bài tập Twist, làm bộ dữ liệu Evaluation cực chất và có thể mở thêm module mẫu của *Dự án phụ AI Game Dev Assistant* ở cuối chặng (nếu muốn). |

**Lịch sinh hoạt mẫu 1 ngày trong tuần (khớp 100% nhịp sống của bạn):**
- `07:00 – 09:30`: Thức dậy, sinh hoạt cá nhân, ăn sáng, đi làm thoải mái (không ép nhồi code sáng sớm).
- `09:30 – 18:00` *(Giờ làm việc — tận dụng 45–60 phút khoảng trống)*: **Chỉ đọc tài liệu theo Guided Pointer, vẽ sơ đồ luồng ra giấy/markdown, ôn câu hỏi Review, thiết kế cấu trúc bảng/hàm cho tối nay** (không cần bật môi trường nặng).
- `18:00 – 21:15`: Tập thể dục 2 tiếng + tắm rửa, ăn tối, nghỉ mắt hoàn toàn khỏi màn hình.
- `21:15 – 23:00` *(1h45p Deep Work tại nhà — 4 tối/tuần, nghỉ tối Thứ 4 hoặc Thứ 6)*: **Mở VS Code (đã tắt AI sinh code) thực hành gõ tay đúng 1 Micro-Slice đã thiết kế ban ngày** → chạy `pytest` → ghi 1 dòng *Resume Breadcrumb*.
- `23:00 – 00:00`: Thư giãn nhẹ, tắt màn hình xanh, ngủ đúng `00:00`.

---

## SECTION E – TECHNOLOGY STACK & RANH GIỚI KHÁI NIỆM KỸ THUẬT

### E.1. Quyết định Tech Stack Chính (Tối ưu riêng cho máy `RAM <= 8GB` & Sát JD TP.HCM 2026)

> **Nguyên tắc chọn lựa**: Một công nghệ cho mỗi tầng. Không chạy theo trào lưu. Ưu tiên tuyệt đối sự ổn định trên máy RAM <= 8GB (< 250MB RAM tiêu thụ cục bộ) nhưng vẫn đúng 100% giao thức và thư viện mà doanh nghiệp đang dùng trên Production.

| Layer | Công nghệ Chính (Học sâu) | Phiên bản & Trạng thái (2026) | Vì sao chọn & Trade-off kỹ thuật | Công nghệ chỉ biết khái niệm (Không học song song) |
|---|---|---|---|---|
| **Programming & Env** | **Python** + **`uv`** | Python `3.12+` / `uv 0.6+` | Python là ngôn ngữ bắt buộc số 1 ở 99% JD AI Engineer. `uv` (viết bằng Rust) quản lý virtualenv & package nhanh gấp 10–50 lần `pip/poetry`, cực nhẹ RAM. | Conda / Poetry (nặng máy, chậm trên Windows RAM 8GB). |
| **Backend API** | **FastAPI** + **Uvicorn** | `fastapi >= 0.115` | Bất đồng bộ (`async/await`) tự nhiên cho gọi LLM song song, tự sinh OpenAPI JSON Schema (cực hợp với Tool Calling), nhẹ hơn Django gấp nhiều lần. | Flask (thiếu async & validation tự nhiên), Django (quá cồng kềnh cho AI microservice). |
| **Validation & Schema** | **Pydantic v2** | `pydantic >= 2.10` | Trái tim của cả FastAPI, Structured Output của LLM, LangGraph State và MCP Tool Input. Nắm chắc Pydantic v2 là nắm 50% độ tin cậy của Agent. | Marshmallow / dataclasses thuần cho biên API. |
| **Database & ORM/Driver** | **PostgreSQL** (`Neon.tech` Free Serverless) + **SQLAlchemy 2.0 / `psycopg` v3** + **Alembic** | Postgres `16/17` | **Giải bài toán RAM <= 8GB**: Neon cung cấp Postgres thật 100% trên Cloud miễn phí (0MB RAM máy bạn, truy cập được cả trên Laptop cá nhân lẫn PC ở nhà, hỗ trợ tạo nhánh DB test). Học cả SQL thuần lẫn SQLAlchemy 2.0 chuẩn. | Tự chạy Postgres Docker container nặng liên tục mỗi ngày; MongoDB (học sau, cần vững quan hệ SQL trước). |
| **Vector Search (RAG)** | **`pgvector`** (trên chính Neon Postgres) | `pgvector >= 0.7` | Gom cả dữ liệu nghiệp vụ (`tasks`, `workspaces`) và vector tri thức (`document_chunks`) vào **cùng 1 PostgreSQL ACID** → dễ JOIN lọc quyền truy cập (metadata filtering) và giảm 1 dịch vụ rời rạc. *Trade-off*: Ở quy mô trăm triệu vector thì Qdrant/Milvus chuyên dụng hơn, nhưng dưới vài triệu vector `pgvector` HNSW dư sức và chuẩn thực tế SME nhất. | Pinecone / Milvus / Qdrant / ChromaDB (chỉ hiểu khi nào cần tách sang Vector DB chuyên dụng). |
| **LLM & Embeddings** | **OpenAI API** (`gpt-4.1-mini` / `gpt-4o-mini` + `text-embedding-3-small`) | SDK `openai >= 1.60` | Chuẩn công nghiệp cho Structured Outputs & Function Calling ổn định nhất; chi phí học tập với dòng `mini` chỉ tốn **~$3–$8/tháng**. Thiết kế qua lớp `LLMClient` mỏng để dễ cắm thêm **Gemini 2.5 Flash (Free Tier)** khi muốn test miễn phí. | Tự chạy Local LLM qua Ollama trên máy RAM <= 8GB (chắc chắn treo máy và model 1B–3B quá yếu để gọi Tool chuẩn). |
| **Agent Framework** | **Pure Python trước** → **LangGraph** (Học sâu duy nhất 1 framework) | `langgraph >= 1.2` | **Tại sao chọn LangGraph thay vì học nhiều framework?** LangGraph mô hình hóa Agent dưới dạng **Đồ thị Trạng thái tường minh (`StateGraph`: Nodes, Edges, Conditional Routing, Checkpointer, `interrupt` HITL)** — rất gần tư duy State Machine trong Unity bạn đã quen, không giấu phép thuật đen như các framework cấp cao, và là từ khóa số 1 trên JD Agentic AI tại TP.HCM & quốc tế. *Trade-off*: Cú pháp ban đầu hơi dài hơn OpenAI Agents SDK, nhưng kiểm soát vòng lặp & phục hồi lỗi Production vượt trội. | **OpenAI Agents SDK / CrewAI / AutoGen** (chỉ đọc đối chiếu kiến trúc 2 giờ ở cuối Board 04 để biết cách trả lời phỏng vấn so sánh). |
| **Tool Protocol** | **Model Context Protocol (MCP)** | `mcp >= 2.0` (`FastMCP`) | Giao thức chuẩn mở kết nối Agent với Tools/Resources bên ngoài. Nhiều JD mới tại TP.HCM (như Kobo Asia) và quốc tế đã đưa thẳng MCP vào yêu cầu kỹ thuật. | Viết plugin đóng cứng riêng cho từng nền tảng. |
| **Queue / Async Jobs** | FastAPI `BackgroundTasks` / `asyncio` *(+ `Upstash Redis` Serverless Free nếu cần ở v1.0)* | Chuẩn Python `asyncio` | Tránh ôm thêm Redis + Celery container làm ngợp kiến thức và tốn RAM ở 4 tháng đầu. Chỉ giới thiệu hàng đợi bất đồng bộ khi tác vụ Agent chạy dài ở cuối chương trình. | Kafka / RabbitMQ / Celery phức tạp (dành cho giai đoạn 2028). |
| **Testing & Evaluation** | **`pytest`** + **Custom Deterministic Eval + `DeepEval`** | `pytest >= 8.x` | `pytest` cho Unit/Integration test (mock LLM để test 0 đồng trong 2 giây); kết hợp bộ chấm điểm tất định (Tool Selection Accuracy, Schema Pass Rate) + `LLM-as-a-Judge` (`DeepEval`) cho Faithfulness/Answer Relevance. | Ragas (tương tự DeepEval, chỉ cần nắm khái niệm metric). |
| **Observability** | **Langfuse Cloud (Hobby Free Tier)** | SDK `langfuse >= 2.50` | 50,000 events/tháng miễn phí, **0MB RAM cục bộ** (tránh self-host Langfuse ngốn 4GB RAM!), soi rõ từng bước trace, latency, prompt version và chi phí USD từng request. | LangSmith / OpenTelemetry thuần (hiểu nguyên lý Span/Trace chung). |
| **Container & Deploy** | **Docker** (Single lightweight container) + **Render / Fly.io / GitHub Actions** | Docker `Dockerfile` multi-stage | Vẫn học viết `Dockerfile` chuẩn (`python:3.12-slim` + `uv`), kiểm tra build và deploy container thật lên PaaS Cloud mà không cần bật cụm 5 containers chạy nền trên máy 8GB RAM mỗi ngày. | Kubernetes (K8s) — quá tầm Junior 6 tháng, hoãn sang 2028–2029. |

### E.2. Phân Biệt Kiến Thức Nền Tảng (Bền vững 10 năm) vs. Phụ Thuộc Framework (Có thể thay đổi sau 1–2 năm)

| Nhóm | Nội dung cụ thể | Chiến lược học của chúng ta |
|---|---|---|
| **Kiến thức Nền tảng (80% giá trị kỹ sư)** | Cấu trúc dữ liệu & bất đồng bộ Python (`asyncio`), giao thức HTTP/REST, mô hình dữ liệu quan hệ & SQL/Transactions, cơ chế Token/Context Window, JSON Schema Tool Calling, vòng lặp State Machine (`Observe → Think/Plan → Act → Reflect`), cách đánh giá hệ thống bất định (Evaluation), bảo mật phân quyền & chống Prompt Injection. | **Bắt buộc tự code tay từ gốc**, hiểu tường tận bản chất trước khi dùng thư viện bọc sẵn. Dù ngày mai LangGraph bị thay bằng framework khác, bạn mất chưa tới 3 ngày để chuyển sang. |
| **Kiến thức Phụ thuộc Framework (20% công cụ tăng tốc)** | Cú pháp `StateGraph` / `Command` / `PostgresSaver` của `LangGraph`, decorator `@mcp.tool()` của `FastMCP`, API client của `Langfuse` hay `DeepEval`. | Chỉ học sau khi đã tự viết bản mini bằng Python thuần; tra trực tiếp Official Docs hiện hành, không học vẹt hàm API. |

### E.3. Bảng Định Nghĩa & Phân Biệt Rạch Ròi 6 Thuật Ngữ Cốt Lõi *(Cấm dùng lẫn lộn — PART 4.G & PART 14 Rule 10)*

Một kỹ sư AI Agent thực thụ ghi điểm tuyệt đối khi phỏng vấn nhờ phân biệt chính xác 6 thực thể sau (minh họa trực tiếp trên chính hệ thống `Personal Workforce` bạn sẽ xây):

| Thuật ngữ | Bản chất kỹ thuật là gì? | KHÔNG phải là gì? | Ví dụ cụ thể trong `Personal Workforce` |
|---|---|---|---|
| **1. `Tool` (Công cụ)** | Một hàm/giao diện thực thi xác định (deterministic hoặc gọi dịch vụ ngoài) có **Input Schema, Output Schema và Side-effect rõ ràng** (đọc DB, tìm vector, tạo task, đọc file). | Không có khả năng tự suy luận hay tự quyết định khi nào nên gọi chính nó. | Hàm `search_sop_chunks(query, workspace_id)` hoặc `create_task(title, priority, assignee)` được phơi ra qua MCP Server. |
| **2. `Agent` (Tác nhân AI)** | Một đơn vị thực thi tự chủ có mục tiêu, sử dụng **LLM làm bộ não ra quyết định trong một vòng lặp (`Agent Loop`)**: quan sát trạng thái → chọn bước tiếp theo / gọi `Tool` → nhận kết quả → tự điều chỉnh cho tới khi đạt điều kiện dừng. | Không phải một lần gọi `llm.chat()` đơn lẻ, và cũng không phải một chuỗi `if/else` cứng nhắc (đó là *Workflow*). | `Research Agent` nhận yêu cầu *"So sánh 3 đối thủ và tóm tắt điểm khác biệt"*, tự quyết định cần truy vấn những gì, thấy thiếu dữ liệu thì tự tìm tiếp rồi mới tổng hợp. |
| **3. `Orchestrator` (Bộ điều phối)** | Tầng điều hướng luồng công việc và trạng thái giữa nhiều bước hoặc nhiều `Agent` (**ai làm trước, ai làm sau, chạy song song hay tuần tự, truyền phần nào của State khi Handoff, gộp kết quả thế nào**). | Không trực tiếp là cái sandbox chặn quyền hệ điều hành, cũng không phải bản thân hàm `Tool`. | `Supervisor Graph` nhận yêu cầu lớn → giao `Planner` chia việc → chạy song song `Research Agent` & `Knowledge RAG` → chuyển kết quả cho `Reviewer` duyệt. |
| **4. `Harness` (Khung kìm cương & Kiểm soát thực thi)** | **Hệ thống bao quanh `Agent`/`Orchestrator` để đảm bảo an toàn, kiểm soát và phục hồi**: nạp ngữ cảnh/chỉ thị chuẩn (`Context & Instructions`), kiểm tra quyền gọi tool (`Permissions`), cô lập vùng truy cập file/mạng (`Sandboxing`), chạy chốt chặn trước/sau (`Pre/Post Hooks`), lưu `Checkpoint`, đóng băng xin phép người (`Human Approval`), `Retry/Timeout/Budget Cap`, và ghi `Audit Log`. | Không phải là "bộ não suy luận" của Agent, cũng không đơn thuần là thư viện đồ thị. *Ví dụ gần gũi bạn đang dùng mỗi ngày: Claude Code / Antigravity chính là các **Agent Harness** bọc quanh model Claude/Gemini!* | Lớp `ExecutionHarness` trong dự án của bạn: chặn không cho `Executor Agent` xóa hàng loạt Task nếu chưa có `approval_token` của người dùng, tự cắt vòng lặp nếu tốn quá `$0.05` hoặc quá `8 steps`, và ghi mọi lệnh gọi tool vào bảng `tool_audit_logs`. |
| **5. `Framework` (Khung thư viện phát triển)** | Bộ thư viện phần mềm cung cấp các cấu trúc trừu tượng có sẵn (class, state graph, interface, serialization) giúp lập trình viên viết `Agent` và `Orchestrator` nhanh hơn thay vì tự viết mọi thứ từ con số 0. | Không phải là hệ thống đang chạy, càng không tự động mang lại một `Harness` an toàn nếu kỹ sư không thiết kế thêm các chốt chặn. | Thư viện `LangGraph` (cung cấp `StateGraph`, `START/END`, `MemorySaver`), `FastAPI`, hay `FastMCP`. |
| **6. `Runtime Environment` (Môi trường thực thi)** | Hạ tầng vật lý/ảo nơi tiến trình code, `Harness`, `Agent` và `Tools` thực sự chạy và tiêu thụ tài nguyên (CPU, RAM, biến môi trường, network, filesystem, quyền OS user). | Không phải logic nghiệp vụ hay prompt của Agent. | Tiến trình Python `3.12` chạy dưới `Uvicorn` bên trong một `Docker Container` Linux (hoặc máy Windows của bạn) với user non-root, giới hạn RAM 512MB và kết nối mạng tới Neon Postgres. |

---

> **Bước tiếp theo để đọc trọn bộ chương trình:**
> 1. Xem đặc tả chi tiết 5 Boards & danh sách Task kỹ thuật (`SECTION C`) tại thư mục [`boards/`](./boards/).
> 2. Xem lịch học 24 tuần khớp khung giờ 9h30–18h & tối 21h15–23h00 (`SECTION D`) tại [`01-WEEKLY-PLAN-24-WEEKS.md`](./01-WEEKLY-PLAN-24-WEEKS.md).
> 3. Xem kiến trúc hệ thống `Personal Workforce v0.1 → v1.0` & 5 nhóm ứng dụng thực tế (`SECTION F & G`) tại [`02-PROJECT-ARCHITECTURE-AND-BUSINESS.md`](./02-PROJECT-ARCHITECTURE-AND-BUSINESS.md).
> 4. Xem Ma trận Năng lực, Bộ câu hỏi phỏng vấn Junior, Phân tích JD TP.HCM & Tầm nhìn 2027–2029 (`SECTION H, I, J`) tại [`03-COMPETENCY-PORTFOLIO-AND-CAREER.md`](./03-COMPETENCY-PORTFOLIO-AND-CAREER.md).
> 5. Bắt đầu ngay **Kế hoạch 7 Ngày Đầu Tiên (`SECTION K`)** tại [`04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md`](./04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md)!
