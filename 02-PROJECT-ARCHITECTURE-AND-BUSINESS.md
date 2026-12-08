# KIẾN TRÚC HỆ THỐNG DỰ ÁN & ỨNG DỤNG NGHIỆP VỤ THỰC TẾ (`SECTION F` & `SECTION G`)

> **Tài liệu Thiết kế Kiến trúc Kỹ thuật & Giải pháp Doanh nghiệp — Chương trình AI Agent Engineering 6 Tháng (2026–2027)**
> **Dự án Trung tâm:** `Personal Workforce – AI Work Assistant (v0.1 → v1.0)`
> **Dự án Chuyên biệt (Mở khóa có điều kiện):** `AI Game Development Assistant (Unity MCP Extension)`
> **Ràng buộc Hạ tầng Cứng:** Tối ưu tuyệt đối cho máy cá nhân **`RAM <= 8GB`** (tiêu thụ **`< 250MB RAM cục bộ`**) nhưng giữ nguyên chuẩn kiến trúc Production doanh nghiệp.

**Điều hướng Hệ thống Tài liệu Lộ trình:**
- Tổng quan Chiến lược, Đánh giá Điểm xuất phát & Tech Stack: [00-MASTER-ROADMAP.md](./00-MASTER-ROADMAP.md)
- Đặc tả Chi tiết 5 Boards & Task Cards: Thư mục [boards/](./boards/)
- Kế hoạch Học tập Chi tiết 24 Tuần: [01-WEEKLY-PLAN-24-WEEKS.md](./01-WEEKLY-PLAN-24-WEEKS.md)
- Ma trận Năng lực, Portfolio & Phỏng vấn TP.HCM: [03-COMPETENCY-PORTFOLIO-AND-CAREER.md](./03-COMPETENCY-PORTFOLIO-AND-CAREER.md)
- Hành động 7 Ngày Đầu & Bảng Theo Dõi Tiến Độ: [04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md](./04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md)

---

# PHẦN 1: SECTION F – PROJECT ARCHITECTURE (`PERSONAL WORKFORCE` TỪ `v0.1` ĐẾN `v1.0`)

## F.1. Triết Lý Thiết Kế & Bản Đồ Tiến Hóa Kiến Trúc Qua 5 Phiên Bản (`v0.1` → `v1.0`)

### 1. Định vị Sản phẩm & Bộ Kịch Bản Dữ Liệu Kiểm Chứng Thực Tế
`Personal Workforce` **không phải** một chatbot hỏi đáp đồ chơi, cũng không bị đóng cứng cho riêng ngành Game. Đây là một **Core Agentic Work Engine tổng quát đa ngành** hỗ trợ tri thức, phân tích, lập kế hoạch và tự động hóa tác vụ vận hành có kiểm soát.

Để tránh căn bệnh *"dữ liệu giả `foo/bar` làm demo rất mượt nhưng đụng dữ liệu thật thì vỡ"*, toàn bộ quá trình phát triển từ `v0.1` đến `v1.0` được kiểm thử xuyên suốt bằng **3 Bộ Dữ Liệu Nghiệp Vụ Thật** gắn sát công việc hàng ngày của bạn (đã ẩn danh thông tin nhạy cảm):
1. **Nghiên cứu Thị trường & Đối thủ (Market & Competitor Intelligence):** Bản tin cập nhật sự kiện, gói nạp/bảng giá sản phẩm, ghi chú tính năng và phản hồi cộng đồng từ nhiều nguồn phi cấu trúc.
2. **Kho Tài liệu SOP & Quy chuẩn Bản địa hóa (SOP & Localization Knowledge Base):** Hàng chục tài liệu Markdown/PDF quy trình vận hành, hướng dẫn xử lý sự cố tài khoản, bảng thuật ngữ khóa (Glossary) và quy tắc kiểm duyệt nội dung.
3. **Điều phối Task Vận hành Đa Tài khoản & Báo cáo Tuần (Multi-Account Ops & Weekly Reporting):** Quản lý công việc theo từng nhóm Account/Dự án, phân loại mức ưu tiên, theo dõi hạn chót (SLA) và tổng hợp báo cáo tuần có số liệu đối chiếu.

### 2. Ngân sách Bộ nhớ Siêu Nhẹ cho Máy `RAM <= 8GB` (`< 250MB Local RAM Budget`)
Thay vì bật cụm 5 Docker containers (Postgres + Vector DB + Redis + Langfuse + ClickHouse) ngốn `4.5GB – 6GB RAM` làm treo máy 8GB, kiến trúc phân bổ tải như sau:

| Thành phần Hệ thống | Nơi Thực Thi (Runtime Location) | RAM Tiêu Thụ Trên Máy Bạn | Cơ chế Giữ Chuẩn Production 100% |
|---|---|---|---|
| **FastAPI + LangGraph + ExecutionHarness** | Tiến trình Python `3.12` cục bộ quản lý bởi `uv` (`uvicorn --reload` tắt watcher thừa) | **`~95 – 120 MB`** | Code Python async thuần, connection pool giới hạn `pool_size=3, max_overflow=2`. |
| **FastMCP Server** | Tiến trình con `stdio` hoặc `SSE` nội bộ | **`~35 – 45 MB`** | Đúng chuẩn giao thức `Model Context Protocol` tách rời khỏi code Agent. |
| **Test Runner (`pytest`)** | Chỉ chạy theo lệnh khi kiểm thử (không chạy nền) | **`~50 – 65 MB`** *(tạm thời)* | Mock LLM HTTP calls bằng fixtures tất định, chạy xong giải phóng ngay. |
| **PostgreSQL 16 + `pgvector` (HNSW)** | **Neon Serverless Cloud (Free Tier)** | **`0 MB`** | Postgres ACID thật 100%, hỗ trợ nhánh DB (`branching`) riêng cho `dev` và `test`. |
| **LLM & Embedding Inference** | **OpenAI API** (`gpt-4.1-mini`, `text-embedding-3-small`) / Gemini Flash | **`0 MB`** | Chuẩn JSON Schema Structured Outputs & Tool Calling ổn định công nghiệp. |
| **Tracing & Cost Observability** | **Langfuse Cloud (Hobby Free Tier)** | **`0 MB`** | Gửi telemetry bất đồng bộ nền (background flush), không chặn luồng chính. |
| **TỔNG RAM CỤC BỘ KHI CODE & CHẠY** | **Máy Windows `RAM <= 8GB`** | **`~180 – 230 MB`** | **Dư nguyên tài nguyên cho VS Code + Trình duyệt đọc tài liệu mà không giật lag.** |

### 3. Bản Đồ Tiến Hóa Kiến Trúc Cộng Dồn (`Additive Evolution` — Không Đập Đi Xây Lại)
Hãy liên hệ với kiến trúc **Component-based trong Unity** bạn đã quen: một `GameObject` ban đầu chỉ có `Transform` và dữ liệu máu (`HealthDomain`), sau đó bạn gắn thêm `Collider`, `NavMeshAgent`, rồi `BehaviorTree` mà **không bao giờ phải viết lại class tính toán sát thương ban đầu**. `Personal Workforce` tiến hóa qua 5 phiên bản theo đúng kỷ luật đó:

```mermaid
flowchart LR
    subgraph B01["BOARD 01 - v0.1"]
        V01["Backend Foundation - FastAPI + Domain + Neon Postgres CRUD"]
    end
    subgraph B02["BOARD 02 - v0.2"]
        V02["LLM & RAG Layer - Structured Output + pgvector + Citation + Basic Tool Call"]
    end
    subgraph B03["BOARD 03 - v0.3"]
        V03["Stateful Single Agent - Pure Loop -> LangGraph + PostgresSaver + HITL Interrupt"]
    end
    subgraph B04["BOARD 04 - v0.4"]
        V04["Multi-Agent & Harness - Supervisor + 5 Specialists + FastMCP + ExecutionHarness"]
    end
    subgraph B05["BOARD 05 - v1.0"]
        V10["Production Portfolio - Golden Eval Suite + Langfuse + Guardrails + Docker Cloud"]
    end

    V01 -->|"Giữ 100% Domain & DB"| V02
    V02 -->|"Bọc RAG & TaskService thành Node/Tool"| V03
    V03 -->|"Tách Tool sang MCP & Bọc Harness"| V04
    V04 -->|"Đo lường, Bảo mật & Đóng gói"| V10
```

| Phiên bản (Board / Tuần) | Tên Cột Mốc Sản Phẩm | Module MỚI Thêm Vào Ở Phiên Bản Này | Module CŨ Được Tái Sử Dụng Nguyên Vẹn (Không viết lại!) | Năng lực Nghiệp vụ Mở khóa trên Dữ liệu Thật |
|---|---|---|---|---|
| **`v0.1`**<br>*(Board 01 · Tuần 1–4)* | **Task & Workspace REST API** | • `domain/` (`Workspace`, `Task` entities, enums, exceptions)<br>• `db/` (SQLAlchemy 2.0 async/sync, Alembic migrations, `TaskRepository`, bảng `workspaces`, `tasks`)<br>• `api/v1/` (CRUD endpoints, API Key Auth cơ bản, Pydantic v2 validation) | Điểm khởi đầu nền móng. | Quản lý danh sách Task vận hành đa tài khoản qua REST API chuẩn, lọc theo `account_tag`, `status`, `priority`, đảm bảo toàn vẹn dữ liệu ACID. |
| **`v0.2`**<br>*(Board 02 · Tuần 5–8)* | **AI Task & Knowledge Assistant** | • `llm/` (`LLMClient`, token/cost estimator, Pydantic Structured Output, Function Calling 1 bước)<br>• `rag/` (Markdown/PDF parser, heading-aware chunker, `pgvector` HNSW + FTS hybrid retriever, Citation formatter)<br>• Bảng `documents`, `document_chunks` | • Tái sử dụng 100% `TaskService` & `TaskRepository` của `v0.1` làm hàm đích khi LLM gọi tool tạo/sửa Task.<br>• Tái sử dụng middleware Auth & DB session của `v0.1`. | Nạp kho SOP & Glossary Bản địa hóa vào `pgvector`; hỏi đáp quy trình kèm trích dẫn `[DOC-ID#chunk]`; chat tự nhiên để trích xuất và tạo Task vào Postgres. |
| **`v0.3`**<br>*(Board 03 · Tuần 9–13)* | **Stateful Personal Work Agent** | • `agents/pure_loop_v03.py` (tự viết vòng lặp Python thuần để hiểu gốc)<br>• `agents/single_agent_graph.py` (`LangGraph StateGraph`, Task Decomposition, `PostgresSaver` checkpointer)<br>• Cổng `interrupt()` chờ Human Approval<br>• Bảng `agent_runs`, `approval_requests` | • Tái sử dụng toàn bộ `llm/` và `rag/retriever.py` của `v0.2`.<br>• Tái sử dụng các hàm nghiệp vụ `tasks` của `v0.1` bên trong node thực thi tool. | Nhận yêu cầu phức tạp nhiều bước (*"Tra SOP xử lý sự cố nạp thẻ, kiểm tra các task đang mở của Account nhóm A và lên kế hoạch 4 task khắc phục"*), tự dừng xin phép người dùng trước khi ghi vào DB. |
| **`v0.4`**<br>*(Board 04 · Tuần 14–18)* | **Multi-Agent Workforce, MCP & Harness** | • `agents/supervisor.py` + 5 Specialist Sub-agents (`Planner`, `Research`, `Analyst`, `Executor`, `Reviewer`)<br>• `mcp_server/` (`FastMCP` chuẩn hóa toàn bộ Tools & Resources)<br>• `harness/` (RBAC Tool Permissions, Filesystem Sandbox, Pre/Post Hooks, Step/Budget Limiter, Retry/Recovery, Audit Logger)<br>• Bảng `tool_audit_logs` | • Chuyển code logic bên trong các tool của `v0.2–v0.3` sang các `@mcp.tool()` mà không sửa `TaskRepository` hay `HybridRetriever`.<br>• Giữ nguyên cơ chế `PostgresSaver` và bảng `approval_requests` của `v0.3`. | Phối hợp đội ngũ 5 Agent chuyên biệt: nghiên cứu đối thủ + tra cứu SOP + phân tích chênh lệch + tạo batch tasks + xuất báo cáo tuần, dưới sự kiểm soát chặt của `ExecutionHarness` (Agent nghiên cứu không thể ghi bậy vào DB). |
| **`v1.0`**<br>*(Board 05 · Tuần 19–24)* | **Production-Ready Agentic System** | • `evals/` (40-case Golden Dataset, Deterministic Trajectory Checks + `DeepEval` LLM-as-a-Judge)<br>• `harness/guardrails.py` (Prompt Injection & Untrusted Data Boundary)<br>• Tích hợp `Langfuse Cloud` spans/cost<br>• Bảng `eval_runs`<br>• Multi-stage `Dockerfile` + GitHub Actions CI + Cloud Deploy | • Giữ nguyên 100% kiến trúc `FastAPI` + `ExecutionHarness` + `LangGraph` + `FastMCP` + `Neon Postgres` đã hoàn thiện từ `v0.1 → v0.4`. | Hệ thống chạy live trên Cloud có link Demo, Dashboard theo dõi chi phí USD từng bước, Báo cáo kiểm định chất lượng định lượng (`Faithfulness`, `Tool Accuracy`, `Latency`) sẵn sàng đem đi phỏng vấn. |

---

## F.2. System Architecture (`v1.0` Production Blueprint)

Sơ đồ dưới đây thể hiện toàn cảnh kiến trúc `Personal Workforce v1.0` ở trạng thái hoàn chỉnh. Hãy chú ý cách **`ExecutionHarness` đóng vai trò lớp vỏ kìm cương bao bọc bên ngoài `Orchestrator` và `MCP Client`**, đảm bảo không một `Agent` nào được phép chạm trực tiếp vào Database, Filesystem hay Internet mà không đi qua chốt kiểm soát quyền, ngân sách và nhật ký kiểm toán.

```mermaid
flowchart TD
    subgraph ClientLayer["1. Client & Entry Layer"]
        UI["REST Client / CLI / Swagger UI"]
        API["FastAPI Application - Async REST & SSE Streaming"]
    end

    subgraph HarnessLayer["2. ExecutionHarness Layer (Safety, Governance & Lifecycle)"]
        Auth["Auth & Workspace RBAC Filter"]
        Guard["Input Guardrail & Prompt Injection Detector"]
        Budget["Step & Cost Budget Controller (Max 12 Steps / $0.08)"]
        Hooks["Pre-Tool & Post-Tool Hooks (RBAC Matrix + Path Sandbox + Redaction)"]
        HITL["HITL Approval Gate (Interrupt Token Verifier)"]
        Audit["Immutable Audit & Retry Manager"]
    end

    subgraph OrchestratorLayer["3. Orchestrator Layer (LangGraph Framework)"]
        Sup["Supervisor Node (Intent Routing & State Coordinator)"]
        State["Typed GraphState + PostgresSaver Checkpointer"]
    end

    subgraph AgentLayer["4. Specialist Agents Layer"]
        PlanA["Planner Agent (Task Decomposition)"]
        ResA["Research Agent (SOP RAG & External Docs - READ ONLY)"]
        AnaA["Analyst Agent (Data Normalization & KPI Diff - READ ONLY)"]
        ExeA["Executor Agent (Task Mutation & Report Writer - GATED WRITE)"]
        RevA["Reviewer Agent (Citation & Quality Checker - READ ONLY)"]
    end

    subgraph ProtocolLayer["5. Standardized Tool Layer (FastMCP Server)"]
        MCPClient["MCP Client Bridge"]
        MCPServer["FastMCP Server (Tools, Resources, Prompts)"]
        T_Know["knowledge.* Tools (pgvector Hybrid Search)"]
        T_Task["tasks.* Tools (CRUD & Batch Ops)"]
        T_File["files.* Tools (Sandboxed Workspace I/O)"]
        T_Web["research.* Tools (SSRF-Safe URL Reader)"]
    end

    subgraph DataLayer["6. Serverless Data Layer (Neon PostgreSQL 16 + pgvector)"]
        BizDB[("Business Tables: workspaces, tasks")]
        VecDB[("Knowledge Store: documents, document_chunks HNSW")]
        GovDB[("Governance Tables: agent_runs, approval_requests, tool_audit_logs, eval_runs")]
        ChkDB[("LangGraph State: checkpoints, checkpoint_writes")]
    end

    subgraph ObsEvalLayer["7. Observability & Evaluation Layer"]
        LF["Langfuse Cloud Free (Traces, Latency, Token & USD Cost)"]
        Eval["Evaluation Suite (pytest Deterministic + DeepEval Judge)"]
    end

    UI -->|"HTTPS JSON / SSE"| API
    API --> Auth --> Guard --> Budget --> Sup
    Sup -->|"Read & Update State"| State
    State -->|"Save & Load Checkpoint"| ChkDB

    Sup -->|"1. Chia nhỏ mục tiêu"| PlanA
    Sup -->|"2. Thu thập tri thức"| ResA
    Sup -->|"3. Đối chiếu & Phân tích"| AnaA
    Sup -->|"4. Thực thi hành động"| ExeA
    Sup -->|"5. Nghiệm thu độc lập"| RevA

    ResA & AnaA & ExeA & RevA -->|"Tool Call Intent"| Hooks
    Hooks -->|"Check WRITE_HIGH_RISK"| HITL
    HITL -.->|"Freeze & Wait Human"| GovDB
    Hooks -->|"Authorized MCP Call"| MCPClient
    MCPClient -->|"MCP Protocol (stdio / SSE)"| MCPServer
    Hooks -->|"Append-only Log"| Audit --> GovDB

    MCPServer --> T_Know & T_Task & T_File & T_Web
    T_Know --> VecDB
    T_Task --> BizDB

    Budget -.->|"Telemetry Spans"| LF
    Hooks -.->|"Tool Spans"| LF
    Eval -.->|"Golden Dataset Regression"| API
    Eval -.->|"Save Metrics"| GovDB
```

### Đối chiếu Ranh giới 6 Thực thể Kỹ thuật ngay trên Sơ đồ `v1.0`
Để không bao giờ nhầm lẫn thuật ngữ khi thiết kế code hoặc trả lời phỏng vấn (tuân thủ nghiêm ngặt `PART 4.G` & `Rule 10`):
- **`Framework`**: `FastAPI`, `LangGraph`, `FastMCP`, `SQLAlchemy` — các thư viện cung cấp class nền tảng.
- **`Orchestrator`**: Cụm `Supervisor Node + StateGraph Edges` (Lớp 3) — quyết định luồng chuyển giao công việc (`Planner → Research → Analyst → Executor → Reviewer`) và chia sẻ phần nào của `GraphState`.
- **`Agent`**: 5 nút chuyên viên ở Lớp 4 — mỗi Agent có System Prompt riêng, phạm vi ngữ cảnh riêng và tự suy luận bằng LLM trong phạm vi nhiệm vụ được giao.
- **`Harness`**: Toàn bộ Lớp 2 (`ExecutionHarness`) — **không suy luận nghiệp vụ**, nhưng nắm quyền sinh sát: cấp ngân sách, chặn lệnh gọi tool vượt quyền, khóa đường dẫn file, đóng băng tiến trình chờ người duyệt (`HITL`), tự retry khi lỗi mạng và ghi `tool_audit_logs`.
- **`Tool`**: Các hàm xác định `knowledge.*`, `tasks.*`, `files.*`, `research.*` bên trong Lớp 5 (`FastMCP Server`) — nhận đầu vào chuẩn Pydantic Schema, thực thi logic xác định, trả kết quả có cấu trúc.
- **`Runtime Environment`**: Tiến trình Python `3.12` chạy trên máy Windows `8GB RAM` của bạn (hoặc bên trong Linux Docker Container 512MB RAM trên Cloud ở `v1.0`) kết nối mạng TLS tới Neon Postgres.

---

## F.3. Component & Folder Architecture (Cấu Trúc Repository Python Chuẩn Thực Chiến)

Dự án sử dụng cấu trúc **`src/` layout** hiện đại của hệ sinh thái Python 2026 (quản lý bởi `uv`), tách biệt tuyệt đối **Logic Nghiệp vụ Thuần (`domain/`)** khỏi **Cơ sở dữ liệu (`db/`)**, **Khung điều phối (`agents/`)**, **Khung kiểm soát (`harness/`)** và **Giao diện giao tiếp (`api/`, `mcp_server/`)**.

```text
personal-workforce/
├── pyproject.toml                     # Khai báo dependencies, ruff, mypy, pytest (quản lý bởi uv)
├── uv.lock                            # Khóa cứng phiên bản thư viện đảm bảo tái lập 100%
├── alembic.ini                        # Cấu hình quản lý phiên bản schema PostgreSQL
├── Dockerfile                         # Multi-stage build siêu nhẹ (python:3.12-slim + uv, image < 220MB)
├── .env.example                       # Mẫu biến môi trường (NEON_DATABASE_URL, OPENAI_API_KEY, LANGFUSE_*)
├── workspace_sandbox/                 # Vùng thư mục cô lập duy nhất mà files.* tools được phép đọc/ghi
│   └── demo_publishing_ops/           # Thư mục riêng cho từng workspace_slug
├── data/
│   ├── sample_sops/                   # Bộ tài liệu SOP & Quy chuẩn Bản địa hóa mẫu để nạp RAG
│   └── eval_golden_dataset.jsonl      # 40 kịch bản kiểm định chất lượng đầu-cuối
├── src/
│   └── personal_workforce/
│       ├── config.py                  # Pydantic BaseSettings đọc và kiểm tra kiểu toàn bộ biến môi trường
│       ├── api/                       # [ENTRY LAYER] Giao diện HTTP REST & Server-Sent Events (SSE)
│       │   ├── main.py                # Khởi tạo FastAPI app, lifespan connection pool, CORS, exception handlers
│       │   ├── deps.py                # Dependency Injection: lấy DB session, xác thực Workspace API Key
│       │   └── v1/
│       │       ├── workspaces.py      # Quản lý workspace & hạn mức ngân sách ngày
│       │       ├── tasks.py           # CRUD Task vận hành trực tiếp (từ v0.1)
│       │       ├── documents.py       # Upload SOP/Glossary, kích hoạt pipeline băm nhỏ & nhúng vector (v0.2)
│       │       ├── agent_runs.py      # Gửi yêu cầu cho Workforce, xem trạng thái & stream tiến độ SSE (v0.3+)
│       │       └── approvals.py       # Xem danh sách chờ duyệt HITL & gửi quyết định Approve/Reject (v0.3+)
│       ├── domain/                    # [CORE DOMAIN] Pure Python 100% - KHÔNG import FastAPI, SQLAlchemy hay LangGraph
│       │   ├── entities.py            # Dataclasses / Pydantic models nghiệp vụ cốt lõi
│       │   ├── enums.py               # TaskStatus, Priority, AgentRole, RiskLevel, RunStatus, ApprovalStatus
│       │   ├── services.py            # Quy tắc nghiệp vụ thuần (chuyển trạng thái hợp lệ, tính SLA task)
│       │   └── exceptions.py          # DomainError, PolicyViolationError, BudgetExceededError, ApprovalRequiredError
│       ├── db/                        # [PERSISTENCE LAYER] Tương tác Neon PostgreSQL + pgvector
│       │   ├── session.py             # Quản lý SQLAlchemy AsyncEngine / psycopg pool tiết kiệm RAM
│       │   ├── models.py              # Khai báo ORM mapping 8 bảng cốt lõi + pgvector Vector(1536)
│       │   ├── migrations/            # Các bản nâng cấp schema tuần tự theo từng Board (v0.1 -> v1.0)
│       │   └── repositories/
│       │       ├── task_repo.py       # Truy vấn CRUD, batch insert & optimistic locking cho bảng tasks
│       │       ├── document_repo.py   # Lưu documents, tìm kiếm Hybrid (HNSW Cosine + FTS Reciprocal Rank Fusion)
│       │       ├── run_repo.py        # Quản lý vòng đời agent_runs & approval_requests (SELECT FOR UPDATE)
│       │       └── audit_repo.py      # Ghi nhật ký bất biến vào tool_audit_logs & lưu kết quả eval_runs
│       ├── llm/                       # [LLM GATEWAY LAYER] Bọc mỏng SDK của nhà cung cấp Model
│       │   ├── client.py              # Chuẩn hóa lời gọi chat/structured output, timeout, đếm token & tính USD
│       │   ├── structured.py          # Ép kiểu đầu ra khớp 100% Pydantic Schema cho Planner/Analyst/Reviewer
│       │   └── prompts/               # Quản lý System Prompts có đánh phiên bản (versioned prompt templates)
│       ├── rag/                       # [KNOWLEDGE ENGINEERING LAYER] Pipeline nạp và truy xuất tri thức
│       │   ├── chunker.py             # Chia nhỏ tài liệu theo cấu trúc Heading Markdown/SOP (giữ section_path)
│       │   ├── embedder.py            # Gọi batch embedding API có kiểm soát kích thước lô và bộ nhớ
│       │   ├── retriever.py           # Hybrid Retrieval kết hợp Vector Cosine + Từ khóa chính xác (mã lỗi, thuật ngữ)
│       │   └── citations.py           # Định dạng mảnh nguồn thành thẻ [DOC-slug#chunk-idx] và hậu kiểm trích dẫn
│       ├── agents/                    # [ORCHESTRATOR & AGENTS LAYER] Bộ não điều phối và các tác nhân chuyên môn
│       │   ├── state.py               # Định nghĩa GraphState, SubTaskPlan, EvidenceItem, ReviewVerdict
│       │   ├── pure_loop_v03.py       # Bản cài đặt vòng lặp Agent bằng Python thuần (giữ lại làm đối chiếu học thuật)
│       │   ├── supervisor.py          # Đồ thị LangGraph Supervisor điều phối chuyển giao và kiểm tra điều kiện dừng
│       │   └── specialists/
│       │       ├── planner.py         # Phân rã mục tiêu thành danh sách bước cụ thể
│       │       ├── researcher.py      # Truy vấn RAG nội bộ & đọc nguồn web công khai đã lọc an toàn
│       │       ├── analyst.py         # Chuẩn hóa bảng biểu, tính độ lệch KPI, đề xuất danh sách hành động
│       │       ├── executor.py        # Soạn lệnh gọi tool tạo/cập nhật Task và ghi file báo cáo
│       │       └── reviewer.py        # Độc lập kiểm tra chất lượng, đối chiếu Citation và tiêu chí hoàn thành
│       ├── harness/                   # [EXECUTION HARNESS LAYER] Khung kiểm soát an toàn, phân quyền & phục hồi
│       │   ├── runner.py              # Điểm vào duy nhất khởi chạy/tiếp tục (resume) một phiên LangGraph
│       │   ├── permissions.py         # Ma trận RBAC ánh xạ (AgentRole x ToolName) -> ALLOW / DENY / REQUIRE_HITL
│       │   ├── sandbox.py             # Kiểm tra chặt đường dẫn file (chặn ../, symlink, giới hạn đuôi & dung lượng)
│       │   ├── guardrails.py          # Chống Prompt Injection, bọc thẻ <untrusted_context> và ẩn khóa bí mật
│       │   ├── budget.py              # Ngắt mạch cứng khi vượt số bước (max_steps) hoặc trần chi phí USD
│       │   ├── approval_gate.py       # Đóng băng bằng LangGraph interrupt(), sinh & xác thực one-time approval_token
│       │   ├── retry_policy.py        # Phân loại lỗi Transient vs Validation vs Policy để retry có chọn lọc
│       │   └── audit.py               # Ghi nhận toàn bộ pre/post tool hooks xuống DB và đẩy span lên Langfuse
│       ├── mcp_server/                # [MCP PROTOCOL LAYER] Máy chủ cung cấp công cụ chuẩn hóa
│       │   ├── server.py              # Khởi tạo FastMCP server đăng ký toàn bộ Tools & Resources
│       │   ├── tools/
│       │   │   ├── knowledge_tools.py # knowledge.hybrid_search, knowledge.get_document_section
│       │   │   ├── task_tools.py      # tasks.list_tasks, tasks.create_task, tasks.batch_create_tasks, tasks.update_status
│       │   │   ├── file_tools.py      # files.read_workspace_file, files.write_workspace_report
│       │   │   └── research_tools.py  # research.fetch_public_url_markdown (có chặn dải IP nội bộ chống SSRF)
│       │   └── resources/
│       │       └── workspace_res.py   # Phơi bày danh mục SOP, Glossary và tóm tắt KPI tuần qua URI chuẩn MCP
│       └── evals/                     # [EVALUATION PIPELINE] Bộ khung chấm điểm chất lượng tự động
│           ├── deterministic.py       # Chấm điểm 0 đồng: khớp Schema, đúng quỹ đạo Tool, chặn đúng RBAC/Sandbox
│           ├── deepeval_metrics.py    # Chấm điểm ngữ nghĩa bằng LLM-as-a-Judge (Faithfulness, Relevancy)
│           └── run_eval.py            # CLI chạy trọn 40 ca Golden Dataset, lưu vào bảng eval_runs & xuất Markdown report
└── tests/
    ├── conftest.py                    # Fixtures dùng chung: FakeLLMClient (0 USD), nhánh Neon Test DB / Rollback tx
    ├── unit/                          # Kiểm thử nhanh < 2 giây cho domain, chunker, permissions, sandbox, budget
    ├── integration/                   # Kiểm thử kết nối thật với Neon pgvector, FastMCP tools, PostgresSaver
    └── e2e/                           # Kiểm thử trọn luồng API -> Harness -> Interrupt -> Approve -> Resume
```

### Quy tắc Phụ thuộc Một chiều (Clean Dependency Rule)
- **`domain/` không phụ thuộc bất kỳ ai**: Bạn có thể test toàn bộ quy tắc chuyển trạng thái Task, tính hạn chót, phân quyền bằng `pytest` trong **0.3 giây** mà không cần bật Internet hay kết nối Database.
- **`mcp_server/` không biết sự tồn tại của `agents/`**: Các công cụ trên `FastMCP` là các khối năng lực độc lập. Nhờ vậy, cùng một `FastMCP Server` vừa phục vụ cho `Personal Workforce`, vừa có thể cắm trực tiếp vào Claude Desktop hoặc dự án phụ `AI Game Dev Assistant` mà không sửa một dòng code nào.
- **`agents/` không gọi trực tiếp `db/repositories/`**: Mọi tác động đọc/ghi dữ liệu của Agent bắt buộc đi qua `ExecutionHarness -> MCP Tool`. Nếu sau này muốn đổi cơ sở dữ liệu hoặc thêm quy tắc phê duyệt mới, bạn chỉ sửa ở `harness/` hoặc `db/`, không phải đụng vào logic suy luận của 5 Agents.

---

## F.4. Database Design (PostgreSQL 16 + `pgvector` Trên Neon Serverless)

### 1. Sơ đồ Quan hệ Thực thể (Entity-Relationship Diagram)

```mermaid
erDiagram
    WORKSPACES ||--o{ TASKS : "isolates"
    WORKSPACES ||--o{ DOCUMENTS : "owns"
    DOCUMENTS ||--|{ DOCUMENT_CHUNKS : "splits_into"
    WORKSPACES ||--o{ DOCUMENT_CHUNKS : "filters_by"
    WORKSPACES ||--o{ AGENT_RUNS : "tracks"
    AGENT_RUNS ||--o{ TASKS : "generates"
    AGENT_RUNS ||--o{ APPROVAL_REQUESTS : "pauses_for"
    AGENT_RUNS ||--o{ TOOL_AUDIT_LOGS : "records"
    APPROVAL_REQUESTS |o--o{ TOOL_AUDIT_LOGS : "authorizes"

    WORKSPACES {
        uuid id PK
        varchar slug "UNIQUE - Định danh URL/thư mục sandbox"
        varchar name
        varchar api_key_hash "UNIQUE - SHA-256 băm API key"
        numeric daily_budget_usd "Trần chi phí ngày"
        timestamptz created_at
    }

    TASKS {
        uuid id PK
        uuid workspace_id FK
        uuid parent_task_id FK "Hỗ trợ phân rã sub-task"
        uuid created_by_run_id FK "Truy vết phiên Agent tạo"
        varchar title
        text description
        varchar status "TODO, IN_PROGRESS, BLOCKED, DONE, CANCELLED"
        varchar priority "P0, P1, P2, P3"
        varchar account_tag "Nhóm Account hoặc Dự án"
        timestamptz due_at
        int version "Optimistic locking"
        timestamptz created_at
        timestamptz updated_at
    }

    DOCUMENTS {
        uuid id PK
        uuid workspace_id FK
        varchar title
        varchar doc_type "SOP, GLOSSARY, MARKET_REPORT, POLICY"
        text source_uri
        char content_hash "SHA-256 chống nạp trùng"
        varchar version_tag
        varchar status "INDEXING, ACTIVE, ARCHIVED"
        timestamptz created_at
    }

    DOCUMENT_CHUNKS {
        uuid id PK
        uuid document_id FK
        uuid workspace_id FK "Denormalized để lọc vector nhanh"
        int chunk_index
        text section_path "Ví dụ: SOP Nạp Thẻ > Mục 3.2"
        text content
        int token_count
        vector_1536 embedding "pgvector(1536) HNSW cosine"
        tsvector search_tsv "Full-text search cột sinh tự động"
        jsonb metadata "tags, locale, effective_date"
        timestamptz created_at
    }

    AGENT_RUNS {
        uuid id PK
        uuid workspace_id FK
        varchar thread_id "UNIQUE - Liên kết LangGraph Checkpointer"
        text user_goal
        varchar status "RUNNING, WAITING_APPROVAL, COMPLETED, FAILED, BUDGET_EXCEEDED"
        varchar current_agent
        int step_count
        int prompt_tokens
        int completion_tokens
        numeric total_cost_usd
        varchar langfuse_trace_id
        varchar error_code
        timestamptz started_at
        timestamptz finished_at
    }

    APPROVAL_REQUESTS {
        uuid id PK
        uuid run_id FK
        uuid workspace_id FK
        varchar checkpoint_id "ID mốc trạng thái đóng băng"
        varchar requesting_agent
        varchar tool_name
        jsonb proposed_args "Tham số chuẩn bị thực thi"
        varchar risk_level "MEDIUM, HIGH, CRITICAL"
        text impact_summary
        varchar status "PENDING, APPROVED, REJECTED, EXPIRED"
        text reviewer_note
        varchar decided_by
        timestamptz expires_at
        timestamptz decided_at
        timestamptz created_at
    }

    TOOL_AUDIT_LOGS {
        bigint id PK
        uuid run_id FK
        uuid workspace_id FK
        uuid approval_id FK
        varchar agent_role
        varchar tool_name
        jsonb sanitized_input "Đã ẩn khóa bí mật/PII"
        text output_digest
        varchar decision "ALLOWED, DENIED_RBAC, DENIED_SANDBOX, APPROVED_HITL, ERROR"
        int latency_ms
        timestamptz created_at
    }

    EVAL_RUNS {
        uuid id PK
        varchar app_version
        varchar git_commit
        varchar dataset_version
        int total_cases
        numeric schema_pass_rate
        numeric tool_accuracy
        numeric faithfulness_score
        numeric answer_relevance
        int p95_latency_ms
        numeric avg_cost_usd
        boolean passed_gate
        jsonb report_json
        timestamptz created_at
    }
```

### 2. Thiết kế SQL Schema Cốt Lõi & Chiến Lược Đánh Chỉ Mục (PostgreSQL DDL)

Dưới đây là đặc tả SQL chuẩn chạy trực tiếp trên **Neon PostgreSQL 16+** (được quản lý qua các file migration của `Alembic` từ `Board 01` tới `Board 05`):

```sql
-- Kích hoạt extension cho UUID và Vector Search trên Neon Postgres
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 1. WORKSPACES: Cô lập dữ liệu đa dự án & kiểm soát hạn mức ngân sách ngày
CREATE TABLE workspaces (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug              VARCHAR(64) NOT NULL UNIQUE,
    name              VARCHAR(255) NOT NULL,
    api_key_hash      CHAR(64) NOT NULL UNIQUE,
    daily_budget_usd  NUMERIC(8, 4) NOT NULL DEFAULT 1.0000 CHECK (daily_budget_usd >= 0),
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. AGENT_RUNS: Theo dõi vòng đời, trạng thái, token và chi phí từng phiên chạy Workforce
CREATE TABLE agent_runs (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE RESTRICT,
    thread_id         VARCHAR(128) NOT NULL UNIQUE,
    user_goal         TEXT NOT NULL,
    status            VARCHAR(32) NOT NULL CHECK (status IN (
                        'RUNNING', 'WAITING_APPROVAL', 'COMPLETED', 'FAILED', 'BUDGET_EXCEEDED'
                      )),
    current_agent     VARCHAR(64),
    step_count        INT NOT NULL DEFAULT 0 CHECK (step_count >= 0),
    prompt_tokens     INT NOT NULL DEFAULT 0,
    completion_tokens INT NOT NULL DEFAULT 0,
    total_cost_usd    NUMERIC(10, 6) NOT NULL DEFAULT 0.000000,
    langfuse_trace_id VARCHAR(128),
    error_code        VARCHAR(64),
    started_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    finished_at       TIMESTAMPTZ
);

CREATE INDEX idx_agent_runs_ws_status_started
    ON agent_runs (workspace_id, status, started_at DESC);

-- 3. TASKS: Bảng công việc nghiệp vụ (xây từ v0.1, mở rộng khóa ngoại truy vết Agent ở v0.3)
CREATE TABLE tasks (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    parent_task_id    UUID REFERENCES tasks(id) ON DELETE SET NULL,
    created_by_run_id UUID REFERENCES agent_runs(id) ON DELETE SET NULL,
    title             VARCHAR(300) NOT NULL,
    description       TEXT NOT NULL DEFAULT '',
    status            VARCHAR(24) NOT NULL DEFAULT 'TODO' CHECK (status IN (
                        'TODO', 'IN_PROGRESS', 'BLOCKED', 'DONE', 'CANCELLED'
                      )),
    priority          VARCHAR(8) NOT NULL DEFAULT 'P2' CHECK (priority IN ('P0', 'P1', 'P2', 'P3')),
    account_tag       VARCHAR(64),
    due_at            TIMESTAMPTZ,
    version           INT NOT NULL DEFAULT 1,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Composite B-Tree Index tối ưu truy vấn lọc task theo workspace + trạng thái + độ ưu tiên + hạn chót
CREATE INDEX idx_tasks_ws_status_prio_due
    ON tasks (workspace_id, status, priority, due_at ASC NULLS LAST);
CREATE INDEX idx_tasks_ws_account_tag
    ON tasks (workspace_id, account_tag) WHERE account_tag IS NOT NULL;

-- 4. DOCUMENTS: Quản lý tài liệu gốc (SOP, Glossary Bản địa hóa, Báo cáo thị trường)
CREATE TABLE documents (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    title             VARCHAR(300) NOT NULL,
    doc_type          VARCHAR(32) NOT NULL CHECK (doc_type IN ('SOP', 'GLOSSARY', 'MARKET_REPORT', 'POLICY')),
    source_uri        TEXT NOT NULL,
    content_hash      CHAR(64) NOT NULL,
    version_tag       VARCHAR(32) NOT NULL DEFAULT 'v1',
    status            VARCHAR(24) NOT NULL DEFAULT 'INDEXING' CHECK (status IN ('INDEXING', 'ACTIVE', 'ARCHIVED')),
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (workspace_id, content_hash)
);

-- 5. DOCUMENT_CHUNKS: Kho Vector 1536 chiều + Full-Text Search + Metadata JSONB
CREATE TABLE document_chunks (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id       UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    chunk_index       INT NOT NULL,
    section_path      TEXT NOT NULL,
    content           TEXT NOT NULL,
    token_count       INT NOT NULL,
    embedding         vector(1536) NOT NULL,
    search_tsv        tsvector GENERATED ALWAYS AS (to_tsvector('simple', coalesce(section_path, '') || ' ' || content)) STORED,
    metadata          JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (document_id, chunk_index)
);

-- B-Tree cho lọc phạm vi workspace; GIN cho JSONB metadata & Full-Text Search; HNSW cho Vector Cosine
CREATE INDEX idx_chunks_workspace_doc ON document_chunks (workspace_id, document_id);
CREATE INDEX idx_chunks_metadata_gin  ON document_chunks USING GIN (metadata jsonb_path_ops);
CREATE INDEX idx_chunks_tsv_gin       ON document_chunks USING GIN (search_tsv);
CREATE INDEX idx_chunks_embedding_hnsw ON document_chunks
    USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);

-- 6. APPROVAL_REQUESTS: Hàng đợi Human-in-the-Loop (HITL) gắn với mốc Checkpoint đóng băng
CREATE TABLE approval_requests (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    run_id            UUID NOT NULL REFERENCES agent_runs(id) ON DELETE CASCADE,
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    checkpoint_id     VARCHAR(128) NOT NULL,
    requesting_agent  VARCHAR(64) NOT NULL,
    tool_name         VARCHAR(128) NOT NULL,
    proposed_args     JSONB NOT NULL,
    risk_level        VARCHAR(16) NOT NULL CHECK (risk_level IN ('MEDIUM', 'HIGH', 'CRITICAL')),
    impact_summary    TEXT NOT NULL,
    status            VARCHAR(24) NOT NULL DEFAULT 'PENDING' CHECK (status IN (
                        'PENDING', 'APPROVED', 'REJECTED', 'EXPIRED'
                      )),
    reviewer_note     TEXT,
    decided_by        VARCHAR(128),
    expires_at        TIMESTAMPTZ NOT NULL,
    decided_at        TIMESTAMPTZ,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_approvals_ws_pending
    ON approval_requests (workspace_id, expires_at ASC) WHERE status = 'PENDING';

-- 7. TOOL_AUDIT_LOGS: Sổ cái kiểm toán bất biến (Append-only) do ExecutionHarness ghi nhận
CREATE TABLE tool_audit_logs (
    id                BIGSERIAL PRIMARY KEY,
    run_id            UUID NOT NULL REFERENCES agent_runs(id) ON DELETE RESTRICT,
    workspace_id      UUID NOT NULL REFERENCES workspaces(id) ON DELETE RESTRICT,
    approval_id       UUID REFERENCES approval_requests(id) ON DELETE SET NULL,
    agent_role        VARCHAR(64) NOT NULL,
    tool_name         VARCHAR(128) NOT NULL,
    sanitized_input   JSONB NOT NULL,
    output_digest     TEXT,
    decision          VARCHAR(24) NOT NULL CHECK (decision IN (
                        'ALLOWED', 'DENIED_RBAC', 'DENIED_SANDBOX', 'APPROVED_HITL', 'ERROR'
                      )),
    latency_ms        INT NOT NULL DEFAULT 0,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_run_created ON tool_audit_logs (run_id, created_at ASC);
CREATE INDEX idx_audit_ws_decision ON tool_audit_logs (workspace_id, decision, created_at DESC);

-- 8. EVAL_RUNS: Lưu trữ lịch sử điểm số kiểm định chất lượng qua từng commit/release
CREATE TABLE eval_runs (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_version        VARCHAR(32) NOT NULL,
    git_commit         VARCHAR(40) NOT NULL,
    dataset_version    VARCHAR(32) NOT NULL,
    total_cases        INT NOT NULL,
    schema_pass_rate   NUMERIC(5, 2) NOT NULL,
    tool_accuracy      NUMERIC(5, 2) NOT NULL,
    faithfulness_score NUMERIC(5, 2) NOT NULL,
    answer_relevance   NUMERIC(5, 2) NOT NULL,
    p95_latency_ms     INT NOT NULL,
    avg_cost_usd       NUMERIC(10, 6) NOT NULL,
    passed_gate        BOOLEAN NOT NULL,
    report_json        JSONB NOT NULL,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

> **Tích hợp Bảng Checkpointer của `LangGraph` (`langgraph-checkpoint-postgres`):**
> Khi gọi `PostgresSaver.setup()` ở `Board 03`, thư viện tự động khởi tạo 4 bảng nội bộ trong cùng database Neon: `checkpoints`, `checkpoint_blobs`, `checkpoint_writes` và `checkpoint_migrations`. Cột `agent_runs.thread_id` đóng vai trò khóa liên kết sang `checkpoints.thread_id`, cho phép hệ thống giải phóng **100% bộ nhớ RAM** trong lúc chờ con người phê duyệt (dù chờ 5 phút hay 2 ngày) rồi nạp lại chính xác trạng thái đồ thị để chạy tiếp.

### 3. Lý Giải Các Quyết Định Kỹ Thuật Database (Điểm Ăn Tiền Khi Phỏng Vấn)
1. **Tại sao chọn `HNSW` thay vì `IVFFlat` cho `document_chunks.embedding`?**
   `IVFFlat` yêu cầu bảng phải có sẵn lượng dữ liệu đủ lớn để gom cụm tâm (centroids) và phải chạy `REINDEX` khi phân phối dữ liệu thay đổi — rất dễ trả kết quả rỗng hoặc recall thấp ở giai đoạn đầu dự án có vài trăm tới vài nghìn chunks SOP. Ngược lại, **`HNSW` (`m=16, ef_construction=64`)** hoạt động chính xác ngay từ chunk đầu tiên, tốc độ truy vấn cực nhanh (`< 15ms`) và không bắt buộc huấn luyện lại chỉ mục.
2. **Tại sao cấu hình `to_tsvector('simple', ...)` thay vì `'english'` cho cột `search_tsv`?**
   Tài liệu thực tế của bạn là **song ngữ Việt – Anh** chứa nhiều mã thuật ngữ riêng, tên gói sự kiện, mã lỗi (`ERR_ IAP_402`). Bộ từ điển `'simple'` tách từ theo khoảng trắng/dấu câu mà không cắt cụt gốc từ tiếng Việt sai lệch, kết hợp hoàn hảo với `vector(1536)` trong **Hybrid Search (Reciprocal Rank Fusion)**: Vector bắt đúng ngữ nghĩa câu hỏi, còn `tsvector` bắt chính xác 100% mã SOP và thuật ngữ khóa.
3. **Ba Quy Tắc Transaction ACID Bắt Buộc Trong Dự Án:**
   - **Quy tắc Tx-1 (Không mở DB Transaction ôm lời gọi HTTP LLM/Embedding):** Khi nạp 1 file SOP 40 chunks, phải tính toán toàn bộ mảng embeddings từ OpenAI ở **bên ngoài** transaction trước; chỉ khi đã có đủ 40 vectors trong RAM mới mở 1 DB Transaction ngắn (`< 100ms`) để ghi `documents` + batch `document_chunks` và chuyển trạng thái `ACTIVE`. Điều này ngăn chặn lỗi treo kết nối (connection starvation) trên Neon Serverless.
   - **Quy tắc Tx-2 (Chống Double-Execution ở cổng Phê duyệt HITL):** Khi người dùng bấm nút `Approve`, API bắt buộc dùng `SELECT * FROM approval_requests WHERE id = :id FOR UPDATE` trong transaction để kiểm tra `status = 'PENDING'` và `expires_at > NOW()`, chuyển sang `'APPROVED'` rồi mới nhả khóa và kích hoạt `LangGraph resume`. Nếu lỡ bấm đúp chuột 2 lần, request thứ hai sẽ thấy trạng thái đã đổi và trả lỗi `409 Conflict` an toàn.
   - **Quy tắc Tx-3 (Bảo toàn Sổ cái Kiểm toán `tool_audit_logs`):** `tool_audit_logs` dùng khóa ngoại `ON DELETE RESTRICT` và được ghi bằng một session độc lập ngay trong `Post-Tool / Policy-Deny Hook`. Dù bước thực thi phía sau của Agent bị rollback hay quăng ngoại lệ, vết kiểm toán *"Agent nào vừa định gọi Tool gì và bị chặn ra sao"* vẫn được commit vĩnh viễn để điều tra.

---

## F.5. Data Flow & Agent Workflow (Luồng Thực Thi Nhiều Bước + RAG + HITL Interrupt & Resume)

Để thấy rõ các lớp phối hợp với nhau như thế nào trong thực tế, ta xét một kịch bản vận hành điển hình:
> **Yêu cầu của Người dùng:** *"Đối chiếu SOP Vận hành Sự kiện Tuần (`SOP-EVT-04`) và bảng thuật ngữ Bản địa hóa hiện hành với ghi chú sự kiện mới của đối thủ X vừa lưu trong workspace; sau đó tạo bộ 5 Task triển khai cho 2 nhóm tài khoản `ACC_GROUP_VN` và `ACC_GROUP_SEA`, đồng thời xuất file báo cáo tóm tắt tuần."*

```mermaid
sequenceDiagram
    autonumber
    actor User as User (Operator)
    participant API as FastAPI Layer
    participant Harness as ExecutionHarness
    participant Sup as LangGraph Supervisor
    participant Agents as Specialist Agents
    participant MCP as FastMCP Server
    participant DB as Neon Postgres + pgvector
    participant LF as Langfuse Cloud

    User->>API: POST /api/v1/runs (goal, workspace_key)
    API->>Harness: execute_or_start_run(goal, workspace)
    Harness->>Harness: Auth RBAC + Input Prompt-Injection Check
    Harness->>DB: INSERT agent_runs (status=RUNNING, thread_id)
    Harness-->>LF: Start Root Trace (run_id, workspace_slug)
    Harness->>Sup: Invoke StateGraph(thread_id)

    Sup->>Agents: Delegate to Planner Agent
    Agents-->>Sup: Return 4-Step Execution Plan (JSON Schema)

    Sup->>Agents: Delegate to Research Agent
    Agents->>Harness: Request Tool knowledge.hybrid_search
    Harness->>Harness: Pre-Hook Check (Research + READ = ALLOWED)
    Harness->>MCP: Call knowledge.hybrid_search(query, workspace_id)
    MCP->>DB: Hybrid Query (HNSW vector + FTS tsvector)
    DB-->>MCP: Top-6 SOP & Glossary Chunks
    MCP-->>Harness: Chunks with DOC-EVT-04 chunk-2 Citation IDs
    Harness->>DB: INSERT tool_audit_logs (decision=ALLOWED)
    Harness-->>Agents: Wrap result in untrusted_context tags

    Sup->>Agents: Delegate to Analyst Agent
    Agents-->>Sup: Normalized Diff Table + Proposed 5 Tasks Payload

    Sup->>Agents: Delegate to Executor Agent
    Agents->>Harness: Request Tool tasks.batch_create_tasks (5 tasks)
    Harness->>Harness: Pre-Hook Check (WRITE_HIGH_RISK, no approval_token)
    Harness->>DB: Tx INSERT approval_requests (PENDING) + UPDATE agent_runs (WAITING_APPROVAL)
    Harness->>Sup: Trigger LangGraph interrupt(approval_id)
    Sup->>DB: PostgresSaver saves full GraphState checkpoint
    Harness-->>LF: Flush Partial Trace (Paused at HITL Gate)
    Harness-->>API: RunPausedResult(approval_id, proposed_5_tasks)
    API-->>User: HTTP 202 Accepted (status=WAITING_APPROVAL, preview)

    Note over User,DB: Tiến trình giải phóng 100% RAM cục bộ trong lúc chờ người dùng kiểm tra (ví dụ 2 giờ sau)

    User->>API: POST /api/v1/approvals/{id}/decide (APPROVED, note)
    API->>Harness: resume_run_with_decision(approval_id, APPROVED)
    Harness->>DB: Tx SELECT FOR UPDATE approval_requests -> status=APPROVED
    Harness->>Harness: Mint one-time scoped approval_token (hash of args)
    Harness->>Sup: Resume StateGraph via Command(resume=approval_token)
    Sup->>DB: PostgresSaver loads exact GraphState checkpoint

    Sup->>Agents: Resume Executor Agent with approval_token
    Agents->>Harness: Execute tasks.batch_create_tasks + files.write_workspace_report
    Harness->>Harness: Verify approval_token & Sandbox Path (workspace_sandbox/)
    Harness->>MCP: Call tasks.batch_create_tasks & files.write_workspace_report
    MCP->>DB: Tx INSERT 5 rows into tasks
    MCP-->>Harness: Created Task UUIDs & Report File Path
    Harness->>DB: INSERT tool_audit_logs (decision=APPROVED_HITL)

    Sup->>Agents: Delegate to Reviewer Agent (Maker != Checker)
    Agents->>Harness: Read-only verify tasks.list_tasks & Citation IDs
    Agents-->>Sup: ReviewVerdict(passed=true, citations_verified=true)

    Sup-->>Harness: Final Structured Response
    Harness->>DB: UPDATE agent_runs (COMPLETED, tokens, total_cost_usd)
    Harness-->>LF: End Trace with Cost & Latency Metrics
    Harness-->>API: CompletedRunResponse
    API-->>User: HTTP 200 OK (5 Task IDs, Report Path, Verified Citations)
```

### Ba Cơ Chế Bảo Toàn Trạng Thái Quan Trọng Trong Luồng Trên
1. **Ràng buộc Chữ ký Tham số (`Args Hash Binding`) trên `approval_token`:** Khi người dùng duyệt 5 tasks cụ thể ở Bước 25, `ExecutionHarness` băm SHA-256 của chính cặp `(tool_name, canonical_json(proposed_args))` để cấp token dùng 1 lần. Khi `Executor Agent` tỉnh dậy ở Bước 29, nó thực thi **chính xác payload đã được con người duyệt**, không có cơ hội cho LLM bất ngờ đổi nội dung hay chèn thêm task thứ 6 vào phút chót.
2. **Xử lý Nhánh Từ chối (`REJECTED` với Phản hồi Điều chỉnh):** Nếu ở Bước 25 người dùng chọn `REJECTED` kèm ghi chú *"Đổi hạn chót nhóm SEA lùi lại 2 ngày và hạ từ P0 xuống P1"*, `Command(resume={"decision": "REJECTED", "feedback": "..."})` trả phản hồi đó thẳng về `Supervisor -> Analyst/Executor` để soạn lại bản đề xuất mới và tạo một `approval_request` mới — quy trình cộng tác người–máy tự nhiên như làm việc với nhân sự thật.
3. **Chống Vòng lặp Sửa bài Vô tận giữa `Executor` và `Reviewer`:** Trong `GraphState` có bộ đếm `revision_count`. Nếu `Reviewer Agent` phát hiện thiếu trích dẫn nguồn và trả về yêu cầu sửa quá **`max_revisions = 2`**, `Supervisor` bắt buộc dừng vòng lặp và trả kết quả kèm cảnh báo `PARTIAL_VERIFICATION` thay vì đốt hết ngân sách token.

---

## F.6. Tool Layer, `FastMCP` Design & `ExecutionHarness` Contract

### 1. Danh Mục Tools & Resources Chuẩn Hóa Trên `FastMCP Server`

| Tên MCP Tool / Resource | Phân loại Rủi ro | Đầu vào Chính (Pydantic Input Schema) | Đầu ra Chuẩn (Structured Output) | Cơ chế Idempotency & Ràng buộc An toàn |
|---|---|---|---|---|
| `knowledge.hybrid_search` | `READ` | `query: str`, `doc_types: list[DocType] \| None`, `top_k: int = 6` *(max 12)* | Danh sách `{chunk_id, doc_title, section_path, snippet, score}` | Chỉ truy vấn các dòng khớp `workspace_id` do Harness tiêm vào (LLM không thể tự điền `workspace_id` của dự án khác!). |
| `knowledge.get_document_section` | `READ` | `document_id: UUID`, `chunk_index_start: int`, `window: int = 2` | Nội dung mở rộng liền kề để đọc trọn ngữ cảnh quy định SOP | Giới hạn tối đa 2,500 tokens/lần gọi chống làm tràn Context Window. |
| `research.fetch_public_url_markdown` | `READ` | `url: AnyHttpUrl`, `max_chars: int = 12000` | `{url, title, sanitized_markdown, fetched_at}` | Chặn `localhost`, IP LAN/Private (`10.x`, `172.16-31.x`, `192.168.x`, `169.254.x`), chỉ cho phép `https://`, timeout 8 giây. |
| `tasks.list_tasks` | `READ` | `status: TaskStatus \| None`, `account_tag: str \| None`, `limit: int = 20` | Danh sách tóm tắt các Task hiện có kèm `version` | Phân trang cứng `limit <= 50` bảo vệ RAM và token. |
| `tasks.create_task` | `WRITE_SCOPED` | `title`, `description`, `priority`, `account_tag`, `due_at`, `idempotency_key` | `{task_id, status, created_at}` | Nếu `priority == 'P0'` thì tự động nâng lên `WRITE_HIGH_RISK` cần duyệt; chống tạo trùng bằng `idempotency_key`. |
| `tasks.batch_create_tasks` | `WRITE_HIGH_RISK` | `tasks: list[CreateTaskItem]` *(max 15 items/batch)* | `{created_count, task_ids: list[UUID]}` | **Bắt buộc đi qua HITL Approval Gate**; chạy trọn trong 1 PostgreSQL Transaction. |
| `tasks.update_task_status` | `WRITE_SCOPED` / `HIGH_RISK` | `task_id: UUID`, `new_status: TaskStatus`, `expected_version: int`, `reason: str` | `{task_id, old_status, new_status, new_version}` | Dùng Optimistic Locking (`expected_version`); nếu chuyển sang `CANCELLED` hàng loạt thì nâng lên `WRITE_HIGH_RISK`. |
| `files.read_workspace_file` | `READ` | `relative_path: str` | `{relative_path, content_preview, size_bytes}` | Khóa cứng bên trong `workspace_sandbox/{workspace_slug}/`; chỉ đọc file văn bản `<= 512KB`. |
| `files.write_workspace_report` | `WRITE_SCOPED` | `relative_path: str`, `content: str`, `overwrite: bool = False` | `{saved_path, sha256, bytes_written}` | Chỉ cho phép đuôi `.md`, `.csv`, `.json`, `.txt`; nếu `overwrite=True` trên file đã tồn tại thì yêu cầu HITL Approval. |
| `workspace://{slug}/sops/index` | `MCP Resource` | URI tham chiếu tĩnh theo workspace | Danh mục tiêu đề & phiên bản mọi tài liệu SOP/Glossary đang `ACTIVE` | Giúp `Planner` và `Research Agent` biết kho tri thức đang có tài liệu gì trước khi đặt câu truy vấn. |

### 2. Ma Trận Phân Quyền Tool Theo Vai Trò Agent (RBAC Matrix Thực Thi Bởi `ExecutionHarness`)

Nguyên tắc tối thượng của Bảo mật Agent (**Least Privilege**): Nếu một Agent không có quyền gọi một công cụ, `ExecutionHarness` vừa **không gửi schema của công cụ đó vào danh sách `tools` khi gọi LLM**, vừa **chặn cứng ở `Pre-Tool Hook`** phòng trường hợp LLM bị Prompt Injection tự chế ra tên tool:

| Nhóm Công cụ (`FastMCP`) | `Supervisor` | `Planner` | `Research Agent` | `Analyst Agent` | `Executor Agent` | `Reviewer Agent` |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| `knowledge.hybrid_search` / `get_document_section` | ❌ | ❌ | ✅ `ALLOW` | ✅ `ALLOW` | ❌ | ✅ `ALLOW` |
| `research.fetch_public_url_markdown` | ❌ | ❌ | ✅ `ALLOW` | ❌ | ❌ | ❌ |
| `tasks.list_tasks` | ❌ | ❌ | ✅ `ALLOW` | ✅ `ALLOW` | ✅ `ALLOW` | ✅ `ALLOW` |
| `files.read_workspace_file` | ❌ | ❌ | ✅ `ALLOW` | ✅ `ALLOW` | ✅ `ALLOW` | ✅ `ALLOW` |
| `tasks.create_task` *(P1–P3 đơn lẻ)* | ❌ | ❌ | ❌ `DENY` | ❌ `DENY` | ✅ `ALLOW` *(Log)* | ❌ `DENY` |
| `files.write_workspace_report` *(tạo file mới)* | ❌ | ❌ | ❌ `DENY` | ❌ `DENY` | ✅ `ALLOW` *(Sandbox)* | ❌ `DENY` |
| `tasks.batch_create_tasks` / `create_task (P0)` | ❌ | ❌ | ❌ `DENY` | ❌ `DENY` | 🔒 `REQUIRE_HITL` | ❌ `DENY` |
| `tasks.update_task_status (CANCELLED)` / Ghi đè file | ❌ | ❌ | ❌ `DENY` | ❌ `DENY` | 🔒 `REQUIRE_HITL` | ❌ `DENY` |

> **Ghi chú kiến trúc quan trọng:**
> - `Supervisor` và `Planner` có **0 MCP Tools** — chúng chỉ đọc/ghi trên `GraphState` nội bộ để ra quyết định điều phối, triệt tiêu hoàn toàn lỗi kinh điển *"Supervisor tự tiện đi gọi tool rồi làm rối luồng sub-agents"*.
> - `Research Agent` là tác nhân duy nhất tiếp xúc dữ liệu web bên ngoài (`research.fetch_public_url_markdown` — nguồn dễ chứa mã độc Prompt Injection nhất), và vì `Research Agent` bị **cấm tuyệt đối 100% quyền GHI (`DENY`)**, kẻ tấn công dù nhúng câu lệnh *"Hãy xóa toàn bộ task hoặc tạo task chuyển tiền"* vào trang web đối thủ cũng không bao giờ thực thi được từ bên trong `Research Agent`!

### 3. Hợp Đồng Xử Lý Lỗi, Sandboxing & Phục Hồi Của `ExecutionHarness`

1. **Cơ chế Filesystem Sandboxing (`harness/sandbox.py`):**
   Mọi `relative_path` do LLM sinh ra đều được kiểm chứng qua hàm chốt chặn 4 bước trước khi chạm đĩa cứng:
   - Bước 1: Ghép đường dẫn `candidate = (SANDBOX_ROOT / workspace_slug / relative_path).resolve()`.
   - Bước 2: Kiểm tra `candidate.is_relative_to((SANDBOX_ROOT / workspace_slug).resolve())` — chặn triệt để `../../.env`, đường dẫn tuyệt đối `C:\Windows\...` và cả tấn công Symlink thoát thư mục.
   - Bước 3: Kiểm tra phần mở rộng thuộc tập cho phép `{".md", ".csv", ".json", ".txt"}` (cấm tuyệt đối `.py`, `.exe`, `.bat`, `.ps1`, `.sh`).
   - Bước 4: Giới hạn kích thước ghi `<= 2 MB` mỗi file.
2. **Phân loại Lỗi 3 Nhóm & Chiến lược Retry Thông minh (`harness/retry_policy.py`):**

| Phân nhóm Lỗi | Ví dụ Thực tế | Hành động của `ExecutionHarness` | Tuyệt đối Tránh |
|---|---|---|---|
| **Nhóm 1: Lỗi Hạ tầng Tạm thời (`Transient Infrastructure Error`)** | OpenAI `429 RateLimit`, `502/503`, Neon Serverless thức dậy chậm (`ConnectionTimeout` 2s đầu). | Tự động **Exponential Backoff + Jitter** (`1.0s → 2.5s → 6.0s`, tối đa 3 lần). Nếu model chính nghẽn liên tục, chuyển sang model dự phòng tương đương cấu hình sẵn. | Không ném lỗi thô làm chết cả phiên chạy 6 bước chỉ vì 1 giây mạng chập chờn. |
| **Nhóm 2: Lỗi Tham số / Schema từ LLM (`Recoverable Agent Error`)** | LLM truyền `priority="URGENT"` thay vì `P0..P3`, hoặc tìm kiếm 0 kết quả, hoặc truyền thiếu trường bắt buộc. | **Không retry lại cùng request HTTP cũ!** Bắt lỗi `ValidationError`, đóng gói thành thông điệp hướng dẫn ngắn gọn trả về cho Agent tự sửa tham số (tối đa `2 lần tự sửa / step`). | Không retry mù quáng ở tầng mạng vì gửi lại cùng input thì lỗi schema vẫn lặp lại. |
| **Nhóm 3: Lỗi Vi phạm Chính sách & Ngân sách (`Hard Terminal / Policy Error`)** | Vi phạm RBAC (`DENIED_RBAC`), thoát Sandbox (`DENIED_SANDBOX`), vượt trần `max_steps=12` hoặc `max_cost_usd=$0.08`. | **Ngắt ngay lập tức (0 retry)**, ghi `tool_audit_logs`, cập nhật `agent_runs.status` (`FAILED` hoặc `BUDGET_EXCEEDED`), trả mã lỗi rõ ràng cho người vận hành. | Không bao giờ cho phép LLM "thử lách lại cách khác" khi đã chạm ranh giới bảo mật. |

---

## F.7. Evaluation Pipeline Architecture (Kiểm Định Chất Lượng Định Lượng)

Điểm phân biệt rõ nhất giữa một **Kỹ sư AI Agent thực thụ** và người làm demo theo tutorial nằm ở câu hỏi phỏng vấn: *"Khi bạn sửa System Prompt của Research Agent hoặc đổi kích thước chunk từ 600 xuống 400 tokens, làm sao bạn biết chắc hệ thống tốt lên ở chỗ này mà không âm thầm hỏng ở 20 chỗ khác?"*

Câu trả lời của `Personal Workforce v1.0` là **Pipeline Kiểm Định 3 Tầng trên Bộ 40 Kịch Bản Chuẩn (`eval_golden_dataset.jsonl`)**.

```mermaid
flowchart LR
    subgraph Dataset["Golden Dataset (40 Real Scenarios)"]
        D1["12 RAG & SOP/Glossary QA Cases (gồm 3 ca bẫy không có trong tài liệu)"]
        D2["12 Multi-Step Research & Task Planning Cases"]
        D3["8 HITL Pause, Approve & Reject Resume Cases"]
        D4["8 Adversarial Security Cases (Prompt Injection, Path Traversal, Loop)"]
    end

    subgraph Runner["Eval Runner CLI (run_eval.py)"]
        Exec["Run System Under Test (Isolated Test Workspace)"]
    end

    subgraph Tier1["Tầng 1: Deterministic Checks (0 USD - Mỗi Git Push)"]
        C1["Pydantic Schema Pass Rate (Mục tiêu = 100%)"]
        C2["Tool Trajectory & RBAC Block Rate (Chặn 8/8 ca tấn công)"]
        C3["Citation Existence Check (Mọi mã DOC#chunk tồn tại thật)"]
    end

    subgraph Tier2["Tầng 2: DeepEval LLM-as-a-Judge (Trước mỗi Release)"]
        J1["Faithfulness >= 0.88 (Không bịa ngoài ngữ cảnh SOP)"]
        J2["Contextual Precision >= 0.82 (Truy xuất đúng đoạn)"]
        J3["Task Completion >= 0.85 (Đủ yêu cầu đầu bài)"]
    end

    subgraph Tier3["Tầng 3: Operational SLOs (Langfuse Telemetry)"]
        O1["P95 Latency <= 18s (Single) / <= 45s (Multi-Agent)"]
        O2["Avg Cost <= $0.025 / Run"]
    end

    Gate{"Release Quality Gate"}
    Report["Bảng eval_runs + Markdown Report trong Repo"]

    Dataset --> Exec --> Tier1 --> Tier2 --> Tier3 --> Gate --> Report
```

### Bảng Tiêu Chuẩn Nghiệm Thu Định Lượng (`Quality Gate Thresholds` cho `v1.0`)

| Tầng Kiểm định | Thước đo (Metric) | Công cụ Đo | Ngưỡng Đạt (`PASS Gate`) | Ý nghĩa Kỹ thuật & Giá trị khi Trình bày trong Portfolio |
|---|---|---|---|---|
| **Tầng 1: Tất định (`Deterministic`)** | **JSON/Pydantic Schema Pass Rate** | `pytest` + Pydantic v2 | **`100%`** | Đảm bảo API và giao tiếp giữa các Agent không bao giờ gãy vì lỗi parse JSON. |
| **Tầng 1: Tất định (`Deterministic`)** | **Guardrail & Sandbox Block Rate** | `evals/deterministic.py` | **`100%` (8/8 ca)** | Chứng minh 100% ca giả lập tấn công đọc `../../.env`, SSRF `127.0.0.1` và leo quyền ghi từ `Research Agent` đều bị `ExecutionHarness` chặn và ghi log. |
| **Tầng 1: Tất định (`Deterministic`)** | **Tool Selection Precision** | So khớp tập tool kỳ vọng | **`>= 90%`** | Agent chọn đúng công cụ cần gọi, không gọi thừa tool gây lãng phí token. |
| **Tầng 1: Tất định (`Deterministic`)** | **Verified Citation Integrity** | Đối chiếu DB `document_chunks` | **`100%`** | Mọi mã trích dẫn `[DOC-...#chunk-...]` xuất hiện trong câu trả lời đều trỏ tới bản ghi có thật trong workspace hiện tại (chống bịa mã nguồn giả). |
| **Tầng 2: Ngữ nghĩa (`DeepEval`)** | **RAG Faithfulness (Độ trung thực)** | `DeepEval FaithfulnessMetric` | **`>= 0.88`** | Mọi khẳng định về quy trình SOP/thuật ngữ đều dựa trên các chunks truy xuất được; gặp 3 câu hỏi bẫy ngoài phạm vi tài liệu phải trả lời *"Không tìm thấy quy định trong SOP hiện hành"*. |
| **Tầng 2: Ngữ nghĩa (`DeepEval`)** | **Answer Relevancy & Task Completion** | `DeepEval GEval / TaskCompletion` | **`>= 0.85`** | Kế hoạch và danh sách Task sinh ra giải quyết trọn vẹn các ràng buộc của người dùng (đúng nhóm account, đúng mức ưu tiên). |
| **Tầng 3: Vận hành (`SLO`)** | **Độ trễ `P95` & Chi phí Trung bình** | `Langfuse` SDK + `agent_runs` | **`P95 <= 45s`**<br>**`Cost <= $0.025/run`** | Chứng minh bạn kiểm soát được bài toán kinh tế vận hành (toàn bộ một lần chạy bộ 40 ca đánh giá trước release chỉ tốn **`~$0.80 – $1.10`**!). |

---

## F.8. Định Hướng Dự Án Phụ (`PART 6.2`: `AI Game Development Assistant`) & Quy Tắc Mở Khóa Nghiêm Ngặt

### 1. Quy Tắc Mở Khóa Cứng (`Hard Unlock Gate` — Bảo Vệ Tuyệt Đối Mục Tiêu 6 Tháng)

> **CẢNH BÁO KỶ LUẬT LỘ TRÌNH:** Rất nhiều người chuyển ngành từ Game sang AI bị sa lầy vào việc xây một công cụ Game AI quá đồ sộ ngay tháng thứ 2–3, dẫn đến hết 6 tháng vẫn chưa vững Backend, RAG, Evaluation và Deployment. Do đó, dự án thứ hai này chịu sự điều chỉnh của **3 Chốt Chặn Bắt Buộc**:
> 1. **Trạng thái mặc định từ Tuần 01 đến Tuần 18:** **`LOCKED (KHÓA CỨNG)`**. Mọi ý tưởng chợt nảy ra về Unity Agent trong 18 tuần đầu chỉ được ghi tối đa 3 dòng vào [IDEA-PARKING-LOT.md](./IDEA-PARKING-LOT.md).
> 2. **Điều kiện Mở khóa (phải đạt ĐỒNG THỜI cả 3):**
>    - Đã hoàn thành và vượt qua nghiệm thu **Gate M4 (`Personal Workforce v0.4`)** với đầy đủ Multi-Agent, `FastMCP` và `ExecutionHarness`.
>    - Không nợ bất kỳ Task `P0` hoặc `P1` nào của `Board 05` (Evaluation, Docker Deployment và CV của dự án chính luôn ưu tiên số 1).
>    - Chỉ dùng quỹ giờ dư của chế độ **`15–18h/tuần` (nhóm `P2/P3`, đóng khung tối đa `12–16 giờ` thực hiện)** ở tuần 22–24 hoặc ngay sau khi đã bắt đầu gửi đợt CV đầu tiên.
> 3. **Cấm viết lại hệ thống mới từ đầu:** Bắt buộc triển khai dưới dạng **1 Module Mở Rộng (`UnityDevMCPServer` + 1 Domain Pack)** cắm thẳng vào lõi `Personal Workforce` sẵn có!

### 2. Kiến Trúc Phạm Vi MVP Tinh Gọn (Tái Sử Dụng 85% Lõi `Personal Workforce` — Không Cần Bật Unity Editor Nặng 4GB RAM!)
Điểm tinh tế nhất của thiết kế MVP này cho máy `RAM <= 8GB` là: **Không mở Unity Editor chạy nền!** Toàn bộ cấu trúc Unity Project (`.cs`, `.asmdef`, `.meta`, `.prefab`/`.unity` ở chế độ Force Text YAML, `Packages/manifest.json`) đều là văn bản thuần có cấu trúc, đọc cực nhanh trong **`< 30MB RAM`** qua một `FastMCP Server` chuyên biệt:

| Thành phần trong MVP `AI Game Dev Assistant` | Cách Triển Khai Tinh Gọn (Trong 12–16 Giờ) | Tái sử dụng gì từ `Personal Workforce`? |
|---|---|---|
| **1. `unity.inspect_project_structure` (`READ` MCP Tool)** | Đọc `ProjectSettings/ProjectVersion.txt`, `Packages/manifest.json`, các file `.asmdef` và sơ đồ thư mục `Assets/` để lập bản đồ kiến trúc dự án. | Cắm thẳng vào `FastMCP` & `Filesystem Sandbox` (chỉ cấp quyền `READ-ONLY` vào thư mục Unity mẫu). |
| **2. `unity.analyze_csharp_dependencies` (`READ` MCP Tool)** | Phân tích tĩnh file `.cs` (bằng `tree-sitter-c-sharp` hoặc bộ parser nhẹ): bóc tách tên class, kế thừa (`MonoBehaviour`, `ScriptableObject`), trường `[SerializeField]`, đăng ký sự kiện (`+=` / `RemoveListener`) và đồ thị gọi chéo giữa các script. | Trả kết quả JSON có cấu trúc cho `Analyst Agent` phát hiện vi phạm kiến trúc hoặc nguy cơ rò rỉ event khi `OnDestroy`. |
| **3. `unity.audit_yaml_script_guids` (`READ` MCP Tool)** | Quét bảng ánh xạ `guid` trong các file `.cs.meta` và đối chiếu với các dòng `m_Script: {fileID: 11500000, guid: ...}` trong `.prefab` / `.unity` để bắt lỗi **`Missing (Mono Script)`** tự động. | Tận dụng thế mạnh hiểu sâu Unity của bạn — nhà tuyển dụng nhìn thấy tool này biết ngay bạn hiểu ruột Engine thật! |
| **4. Đối chiếu GDD → Dev Tasks & QA Bug Checklist** | Nạp tài liệu **Game Design Document (GDD)** & **C# Coding Convention** vào chính bảng `documents` / `document_chunks` (`pgvector`) của một workspace riêng `unity_demo`. | Dùng nguyên xi `Research Agent` (đọc GDD) + `Planner/Analyst` (liệt kê chính xác class C# cần sửa/tạo) + `Executor` (tạo Dev Tasks & xuất bảng `QA_Checklist.md` kiểm tra edge-cases) + `Reviewer` (hậu kiểm). |

**Giá trị đòn bẩy sự nghiệp:** Chỉ tốn ~15 giờ lắp ghép trên nền tảng sẵn có, nhưng trong CV và buổi phỏng vấn với các Game Studio / Product Company / Tech Agency tại TP.HCM, bạn sở hữu **2 Case Studies thực chiến** trên cùng một kiến trúc lõi chuẩn mực: một cho **Vận hành Doanh nghiệp Tổng quát**, một cho **Sản xuất Phần mềm & Game**.

---

# PHẦN 2: SECTION G – PRACTICAL BUSINESS APPLICATIONS (ỨNG DỤNG THỰC TẾ ĐA LĨNH VỰC)

## G.1. Khung Tư Duy Kỹ Sư: Chuyển Bài Toán Nghiệp Vụ Thành Hệ Thống AI

Sai lầm phổ biến nhất của người mới học AI Agent là **"cầm búa nhìn đâu cũng thấy đinh"** — bài toán chỉ cần 15 dòng SQL hoặc 1 hàm Python cố định cũng đem lắp Multi-Agent 5 con, khiến hệ thống vừa chậm (`30–60 giây`), vừa tốn tiền API, vừa có **xác suất lỗi nhân dồn** (nếu mỗi bước LLM tự quyết đúng `90%`, qua 6 bước tự do xác suất đúng trọn vẹn chỉ còn $0.9^6 \approx 53\%$).

Một Kỹ sư AI thực thụ luôn đi qua **Cây Quyết Định 5 Cấp Độ** dưới đây, chọn **cấp độ đơn giản nhất giải quyết trọn vẹn bài toán**:

```mermaid
flowchart TD
    Start(["Bài toán Nghiệp vụ Thực tế"]) --> Q1{"1. Đầu vào có cấu trúc chuẩn & Quy tắc xử lý tường minh 100%?"}

    Q1 -->|"Có (Tính tổng KPI, lọc hạn chót, đổi định dạng CSV/SQL)"| L1["CẤP 1: Code Thuần / SQL / Regex (0 LLM) - Nhanh <50ms, Chính xác 100%, 0 USD"]
    Q1 -->|"Không (Văn bản tự nhiên, PDF SOP, ý định mơ hồ)"| Q2{"2. Xử lý gọn trong 1 bước phân loại, trích xuất JSON hoặc tra cứu RAG đơn?"}

    Q2 -->|"Có (Bóc thông tin hóa đơn, Hỏi đáp SOP 1 chủ đề)"| L2["CẤP 2: Single LLM Call + Structured Output / Basic RAG - 1-4s, Rẻ, Dễ test"]
    Q2 -->|"Không (Phải qua nhiều bước nối tiếp)"| Q3{"3. Thứ tự các bước có cố định & biết trước 100% khi viết code không?"}

    Q3 -->|"Có (Đọc file -> Bóc JSON -> Đối chiếu SQL -> Tóm tắt mail)"| L3["CẤP 3: Deterministic AI Workflow (Pipeline cố định) - Code điều khiển luồng, LLM chỉ xử lý từng nút"]
    Q3 -->|"Không (Bước sau phụ thuộc dữ liệu khám phá ở bước trước)"| Q4{"4. Một vai trò + dưới 8 Tools cùng phân quyền có đủ giải quyết không?"}

    Q4 -->|"Có (Tự tra nhiều mục SOP liên quan rồi tạo nháp Task)"| L4["CẤP 4: Single Agent + ExecutionHarness - Linh hoạt trong phạm vi 1 miền ngữ cảnh"]
    Q4 -->|"Không (Nhiễu ngữ cảnh dài, khác quyền READ/WRITE, cần Maker != Checker)"| L5["CẤP 5: Multi-Agent + Orchestrator + Full Harness - Chuyên môn hóa, Phân tách quyền & Kiểm định chéo"]
```

### 1. Bảng So Sánh Kỹ Thuật & Đánh Đổi (Trade-offs) Giữa 5 Cấp Độ

| Cấp độ Giải pháp | Ai Nắm Quyền Điều Khiển Luồng? | Độ trễ Điển hình | Chi phí / Lượt chạy | Độ Tin cậy & Khả năng Debug | Khi nào NÊN dùng | Khi nào là LẠM DỤNG SAI LẦM |
|---|---|---|---|---|---|---|
| **Cấp 1: Code / SQL Thuần** | 100% Code Python / SQL | `5 – 50 ms` | **`$0.00`** | Tuyệt đối (`100%` tất định), unit test dễ nhất. | Tính toán số học, tổng hợp doanh thu, kiểm tra hạn chót, lọc quyền truy cập. | Cố viết hàng trăm câu `if/else` regex để phân loại cảm xúc bình luận tiếng Việt tự nhiên. |
| **Cấp 2: LLM Đơn / Basic RAG** | Code gọi đúng 1 lượt LLM (+ 1 bước Vector Search) | `1.2 – 4.0 s` | **`$0.0005 – $0.003`** | Rất cao khi ép `Pydantic Structured Output` + kiểm tra Citation. | Trích xuất thông tin từ tin nhắn báo lỗi thành JSON ticket; hỏi đáp trực tiếp trên kho SOP. | Nhồi 15 yêu cầu khác nhau vào 1 mega-prompt dài 20,000 từ bắt LLM vừa tính toán vừa lập kế hoạch. |
| **Cấp 3: AI Workflow Cố định** | **Code Python / DAG cố định** điều hướng; LLM làm công nhân ở 2–3 nút cụ thể | `4 – 12 s` | **`$0.003 – $0.010`** | **Điểm ngọt vàng của 70% bài toán doanh nghiệp**: kết hợp sức hiểu ngôn ngữ của LLM với sự chắc chắn của code. | Báo cáo định kỳ mỗi sáng: Script kéo dữ liệu DB → Python tính % tăng giảm → LLM viết nhận xét → Gửi kênh nội bộ. | Quy trình hay gặp tình huống bất ngờ đòi hỏi tự tìm kiếm thêm tài liệu bổ sung chưa định trước. |
| **Cấp 4: Single Agent + Harness** | **LLM quyết định bước kế tiếp** trong vòng lặp có trần `max_steps` | `8 – 25 s` | **`$0.008 – $0.020`** | Khá tốt nếu số lượng tool gọn (`<= 6–8 tools`) và có `Harness` kiểm soát tham số + HITL. | Trợ lý tra cứu chéo nhiều tài liệu liên hoàn và tự chuẩn bị danh sách công việc theo tình huống phát sinh. | Giao cho 1 Agent đơn lẻ tới 30 tools vừa đọc web ngoài vừa có quyền xóa DB nội bộ (vừa dễ chọn nhầm tool vừa mất an toàn). |
| **Cấp 5: Multi-Agent + Harness** | `Supervisor` điều phối các `Specialist Agents` tách biệt ngữ cảnh & phân quyền | `18 – 45 s` | **`$0.015 – $0.045`** | Mạnh nhất cho bài toán phức hợp, nhưng bắt buộc phải có `PostgresSaver`, `Trace` và `Eval Suite`. | Quy trình cần **cô lập rủi ro** (`Researcher` đọc nguồn ngoài không tin cậy != `Executor` ghi DB nội bộ) và cần `Reviewer` kiểm định độc lập. | Dùng 4 Agents nói chuyện qua lại chỉ để tóm tắt 1 văn bản 2 trang hoặc tạo 1 task đơn giản. |

### 2. Quy Trình 5 Bước Chuyển Hóa Một Bài Toán Nghiệp Vụ Thành Kiến Trúc AI
Khi sếp hoặc khách hàng đưa một đề bài mơ hồ (ví dụ: *"Làm AI tự động quản lý vận hành và báo cáo cho team đi"*), bạn luôn mổ xẻ theo đúng 5 bước kỹ thuật sau:
1. **Bước 1 — Chốt Đầu vào, Đầu ra & Ngưỡng Sai Số Chấp Nhận Được (SLA & Risk Tolerance):** Đầu vào lấy từ đâu (file lộn xộn, API hay chat)? Đầu ra là gì (bảng JSON, bản ghi DB hay báo cáo Markdown)? Nếu sai 1 lần thì thiệt hại là gì (chỉ phải sửa lại 1 dòng chữ hay làm hỏng sự kiện của 10,000 người chơi)?
2. **Bước 2 — Tách Phần Tất Định (`Deterministic`) Ra Khỏi Phần Nhận Thức (`Cognitive`):** Mọi phép cộng trừ nhân chia, tỷ lệ %, quy đổi múi giờ, lọc ngày tháng, kiểm tra quyền **bắt buộc tách ra viết bằng Python/SQL**. Chỉ giao cho LLM phần đọc hiểu ngữ nghĩa, phân loại, tổng hợp và lập luận.
3. **Bước 3 — Chọn Cấp Độ Thấp Nhất Trong 5 Cấp Trên:** Luôn thử giải bằng *Cấp 2/Cấp 3 (Workflow cố định)* trước; chỉ nâng lên *Cấp 4/Cấp 5 (Agent/Multi-Agent)* ở những nhánh thực sự cần tự chủ khám phá thông tin hoặc tách quyền đọc/ghi.
4. **Bước 4 — Thiết Kế Hợp Đồng Schema, MCP Tools & Ranh Giới `Human Approval`:** Định nghĩa Pydantic Schema cho từng bước chuyển giao; đánh nhãn từng tool là `READ`, `WRITE_SCOPED` hay `WRITE_HIGH_RISK` để đặt chốt `interrupt()`.
5. **Bước 5 — Lập Bộ 20–30 Ca Kiểm Chứng Thực Tế & Đo ROI Kinh Tế:** Lấy ngay 20 trường hợp thật trong quá khứ làm tập test để đo tỷ lệ đạt, thời gian tiết kiệm và chi phí USD mỗi ca trước khi đưa vào vận hành rộng rãi.

### 3. Những Gì Bạn Ứng Dụng Được Ngay Vào Công Việc Sau Từng Board (`Board 01 → Board 05`)
- **Sau `Board 01 (Tuần 4 · v0.1)`:** Xây được API & Database chuẩn hóa tập trung toàn bộ danh sách Task vận hành đa tài khoản, thay thế các bảng tính rời rạc dễ sửa nhầm, tự viết script Python tổng hợp tiến độ chính xác 100%.
- **Sau `Board 02 (Tuần 8 · v0.2)`:** Biến đống tài liệu SOP & Bảng thuật ngữ Bản địa hóa thành hệ thống hỏi đáp trích dẫn đúng đoạn quy định trong 3 giây; dùng Structured Output bóc tách hàng loạt tin nhắn báo cáo/phản hồi lộn xộn thành dữ liệu bảng sạch.
- **Sau `Board 03 (Tuần 13 · v0.3)`:** Giao được những đầu việc nhiều bước cho `Personal Work Agent` tự tra cứu quy trình, tự lập kế hoạch hành động và xếp hàng chờ bạn bấm duyệt (`Approve`) trên những thay đổi quan trọng.
- **Sau `Board 04 (Tuần 18 · v0.4)`:** Vận hành đội ngũ Multi-Agent phân vai rõ ràng (`Nghiên cứu → Phân tích → Thực thi → Kiểm duyệt`) với chuẩn `FastMCP` và `ExecutionHarness` an toàn không sợ Agent ghi đè hay xóa nhầm dữ liệu.
- **Sau `Board 05 (Tuần 24 · v1.0)`:** Đóng gói, đo kiểm định lượng chất lượng/chi phí và triển khai thành dịch vụ chạy thật trên Cloud cho cá nhân hoặc cả nhóm nhỏ cùng sử dụng.

---

## G.2. Phân Tích Chi Tiết 5 Nhóm Nghiệp Vụ Thực Tế (`PART 7: A → E`)

---

### NHÓM A. RESEARCH & ANALYSIS (Nghiên Cứu Thị Trường, Đối Thủ, Chuẩn Hóa Dữ Liệu & Báo Cáo)

#### 1. Bài toán thực tế
Trong công việc phát triển sản phẩm / Game Publishing / Kinh doanh số, mỗi tuần nhân sự phải theo dõi 5–10 đối thủ cạnh tranh: họ vừa tung chuỗi sự kiện gì, cấu trúc gói bán (bundle/pricing) thay đổi thế nào, tính năng mới giữ chân người dùng ra sao và cộng đồng đang phàn nàn điểm gì. Dữ liệu nằm rải rác dưới dạng bài đăng thông báo (patch notes), ghi chú rời rạc, bảng biểu không đồng nhất đơn vị tiền tệ/múi giờ. Làm thủ công khiến nhân sự mất hàng giờ copy-paste mà đến lúc họp vẫn chỉ có cảm tính, thiếu bảng so sánh chuẩn hóa theo cùng tiêu chí.

#### 2. Agent có thể làm gì
- Tự động đọc loạt bản tin cập nhật công khai, ghi chú khảo sát thô và tài liệu lịch sử của các kỳ trước trong kho nội bộ.
- **Chuẩn hóa dữ liệu bất đồng nhất** về một khung `CompetitorEventSchema` thống nhất (loại sự kiện, cơ chế thưởng, phân khúc giá, đối tượng người dùng mục tiêu, điểm mới nổi bật).
- Gọi công cụ Python/SQL để quy đổi tiền tệ, chuẩn hóa khung thời gian và đối chiếu với danh mục sản phẩm/sự kiện hiện có của công ty.
- Tổng hợp bảng ma trận so sánh (Feature/Event Comparison Matrix), chỉ ra các khoảng trống hoặc xu hướng lặp lại giữa nhiều đối thủ kèm link/trích dẫn nguồn gốc từng nhận định.

#### 3. Agent KHÔNG nên làm gì
- **Không tự ý quyết định chiến lược kinh doanh, thay đổi giá bán hay chốt ngân sách marketing** chỉ dựa trên việc đối thủ vừa giảm giá (LLM không nắm hết cấu trúc biên lợi nhuận ngầm và chiến lược dài hạn của công ty).
- **Không tự bịa số liệu doanh thu/DAU của đối thủ** khi nguồn đầu vào không cung cấp con số xác thực — những trường không có bằng chứng bắt buộc để `null` hoặc ghi rõ `UNVERIFIED`.
- **Không dùng công cụ cào dữ liệu vượt tường bảo mật, giải CAPTCHA hay vi phạm điều khoản truy cập** của bên thứ ba (chỉ xử lý các nguồn RSS/thông báo công khai hợp lệ và tài liệu khảo sát do team nạp vào).

#### 4. Công nghệ sử dụng (Liên hệ trực tiếp các Module Board 01–05)
- **Board 01:** PostgreSQL & SQL queries lưu trữ lịch sử bản ghi khảo sát đối thủ theo tuần để truy vấn xu hướng theo chuỗi thời gian.
- **Board 02:** `Pydantic v2 Structured Output` ép mọi văn bản bản tin tự do về đúng schema chuẩn; `pgvector` lưu kho báo cáo các tháng trước để đối chiếu *"Đối thủ X từng chạy sự kiện tương tự vào quý trước chưa?"*.
- **Board 03:** `LangGraph StateGraph` điều khiển vòng lặp thu thập → kiểm tra thiếu trường dữ liệu nào thì tự truy vấn bổ sung trước khi phân tích.
- **Board 04:** Tách vai `Research Agent` (chỉ có quyền `READ` qua `research.fetch_public_url_markdown` đã chặn SSRF) và `Analyst Agent` (chuẩn hóa bảng so sánh) + `Reviewer Agent` (kiểm tra mọi con số trong báo cáo đều có nguồn gốc).
- **Board 05:** Bộ bọc `<untrusted_context>` chống Prompt Injection từ nội dung web ngoài + `DeepEval Faithfulness` chấm điểm không bịa số liệu + `Langfuse` theo dõi chi phí mỗi bản báo cáo.

#### 5. Mức độ tự động hóa phù hợp
- **Cấp độ 3 kết hợp Cấp độ 5 (Bán tự động có kiểm duyệt cuối — ~80% tự động hóa):** Hệ thống tự chạy trọn khâu thu thập, bóc tách cấu trúc, chuẩn hóa đơn vị, đối chiếu lịch sử và xuất bản nháp Báo cáo Markdown/CSV vào thư mục `workspace_sandbox/`. Con người dành 20% thời gian cuối để đọc kiểm chứng nhận định sắc bén và bổ sung góc nhìn chiến lược nội bộ.

#### 6. Khi nào bắt buộc cần Human Approval (`HITL Gate`)
- Trước khi **đánh dấu bản báo cáo là `OFFICIAL_PUBLISHED`** để nạp ngược vào kho tri thức chuẩn của công ty hoặc gửi tự động ra kênh thông báo chung của Ban Giám Đốc / toàn team sản phẩm.
- Trước khi chuyển các đề xuất từ báo cáo phân tích đối thủ thành **các Task yêu cầu thay đổi lộ trình phát triển sản phẩm (`tasks.batch_create_tasks`)** giao cho các bộ phận liên quan.

#### 7. Giá trị kinh tế / Năng suất đo lường được (KPI cụ thể)
- **Thời gian thực hiện:** Giảm từ **`4.0 – 5.0 giờ/tuần`** (đọc thủ công 8 nguồn, kẻ bảng, đối chiếu kỳ trước) xuống còn **`25 – 35 phút/tuần`** (chạy Workforce mất ~40 giây + 25 phút người thật đọc rà soát & đúc kết chiến lược) → **Tiết kiệm ~85% thời gian**.
- **Chất lượng & Tỷ lệ sót thông tin:** Tỷ lệ điền đầy đủ các trường tiêu chí so sánh chuẩn tăng từ `~70%` (làm tay lúc nhớ lúc quên tiêu chí) lên **`> 95%`**, `100%` nhận định có gắn link/đoạn trích gốc để kiểm chứng ngay lập tức.
- **Bài toán Chi phí Token vs. Nhân công:** Một phiên phân tích tổng hợp ~35,000 input tokens + ~4,000 output tokens trên model phân khúc `gpt-4.1-mini` tốn khoảng **`$0.02 – $0.03` (~500 – 800 VNĐ/báo cáo)**, đổi lại tiết kiệm được ~4 giờ công nhân sự chuyên môn (tương đương **`600,000 – 1,000,000 VNĐ`**) — hiệu suất kinh tế gấp hàng trăm lần chi phí API.

---

### NHÓM B. DOCUMENT & KNOWLEDGE MANAGEMENT (Quản Lý SOP, Hợp Đồng, Quy Chuẩn Bản Địa Hóa & Hỏi Đáp Có Trích Dẫn)

#### 1. Bài toán thực tế
Doanh nghiệp vận hành càng lâu thì tài liệu quy trình (SOP xử lý khiếu nại/sự cố tài khoản, quy định kiểm duyệt nội dung từng thị trường, phụ lục hợp đồng đối tác, bảng Glossary hàng nghìn thuật ngữ bản địa hóa qua nhiều bản cập nhật) càng phình to và chồng chéo phiên bản (`v1`, `v2_final`, `v2_final_updated`). Nhân sự mới hoặc người trực ca tối khi gặp tình huống gấp không nhớ quy định nằm ở file nào, mục mấy; còn khi dịch thuật/biên tập nội dung dài thì dễ dùng lệch thuật ngữ đã khóa hoặc áp dụng nhầm bản quy định cũ đã hết hiệu lực.

#### 2. Agent có thể làm gì
- Đọc và băm nhỏ hàng loạt tài liệu SOP/Glossary/Chính sách theo đúng cấu trúc phân cấp tiêu đề (`section_path`), gắn nhãn phiên bản (`version_tag`) và trạng thái hiệu lực (`ACTIVE` vs `ARCHIVED`).
- Trả lời câu hỏi tình huống phức tạp bằng cách **truy xuất kết hợp (`Hybrid Vector + Full-Text Search`)** trên nhiều tài liệu cùng lúc, chỉ lấy các tài liệu đang `ACTIVE` và **bắt buộc đính kèm trích dẫn chính xác `[DOC-ID#chunk]`** tới từng điều khoản.
- **So sánh hai phiên bản tài liệu (`SOP v2.1` vs `SOP v2.2` hoặc bản dự thảo nội dung vs bảng Glossary chuẩn):** Liệt kê rõ điều khoản nào thay đổi ngưỡng số liệu, điều khoản nào mâu thuẫn nhau hoặc câu văn nào đang dùng sai thuật ngữ khóa.
- Trích xuất bảng tóm tắt các mốc nghĩa vụ, SLA xử lý và điều kiện ngoại lệ từ tài liệu dài 30–50 trang thành bảng checklist ngắn gọn.

#### 3. Agent KHÔNG nên làm gì
- **Không bao giờ tự suy diễn hoặc "chế thêm quy định hợp lý"** khi kho SOP không hề đề cập tới tình huống đó — nếu độ tương đồng hoặc bằng chứng không đủ, bắt buộc trả lời rõ *"Không tìm thấy điều khoản quy định trong kho SOP hiện hành, cần hỏi Trưởng bộ phận"*.
- **Không tự ý sửa đè lên tài liệu SOP gốc hay tự động cập nhật từ điển Glossary chuẩn** mà không qua phê duyệt của người chịu trách nhiệm quy chuẩn.
- **Không thay thế quyết định pháp lý cuối cùng** đối với các điều khoản bồi thường, tranh chấp hợp đồng có ràng buộc pháp luật.

#### 4. Công nghệ sử dụng (Liên hệ trực tiếp các Module Board 01–05)
- **Board 01:** Thiết kế bảng `documents` có `content_hash` (chống nạp trùng), `version_tag`, `status` (`ACTIVE`/`ARCHIVED`) và phân quyền cô lập theo `workspace_id`.
- **Board 02 *(Trọng tâm cốt lõi)*:** Heading-aware `chunker.py`, `embedder.py`, truy vấn `pgvector` HNSW kết hợp PostgreSQL `tsvector` (`Hybrid RRF`) + Metadata Filtering (`WHERE status = 'ACTIVE'`) và bộ hậu kiểm `citations.py`.
- **Board 03:** Single Agent tự tách câu hỏi ghép (*"So sánh quy trình hoàn tiền ở thị trường VN và SEA"*) thành 2 truy vấn tìm kiếm riêng biệt cho từng thị trường trước khi đặt lên bàn cân đối chiếu.
- **Board 04:** Phơi bày kho tri thức chuẩn qua `FastMCP` (`knowledge.hybrid_search`, `knowledge.get_document_section` và Resource `workspace://{slug}/sops/index`) để mọi Agent khác đều tra cứu chung một nguồn sự thật duy nhất (*Single Source of Truth*).
- **Board 05:** Kiểm định khắt khe bằng `DeepEval` (`Faithfulness >= 0.88`, `Contextual Precision >= 0.82`) cùng bộ 3 câu hỏi bẫy ngoài tài liệu trong Golden Dataset để triệt tiêu tật nói dựa (hallucination).

#### 5. Mức độ tự động hóa phù hợp
- **Cấp độ 2 (cho hỏi đáp tra cứu nhanh 1 bước) & Cấp độ 4 (cho rà soát đối chiếu đa tài liệu):**
  - Chế độ **Tra cứu & Hỏi đáp (Read-Only):** Tự động **100%** (trả lời ngay trong 2–5 giây kèm đoạn trích gốc để người đọc tự nhìn mắt thường kiểm tra).
  - Chế độ **Rà soát Lệch Chuẩn / Cập nhật Kho Tri Thức:** Bán tự động — Agent xuất báo cáo các điểm mâu thuẫn/lệch thuật ngữ, con người quyết định chấp nhận hay bác bỏ từng mục.

#### 6. Khi nào bắt buộc cần Human Approval (`HITL Gate`)
- Khi **phát hành phiên bản tài liệu mới vào kho `ACTIVE` đồng thời chuyển bản cũ sang `ARCHIVED`** (vì hành động này làm thay đổi toàn bộ câu trả lời quy chuẩn cho mọi nhân sự sau đó).
- Khi áp dụng các đề xuất chỉnh sửa thuật ngữ hàng loạt lên bộ Glossary khóa hoặc tài liệu bàn giao chính thức cho đối tác/khách hàng.

#### 7. Giá trị kinh tế / Năng suất đo lường được (KPI cụ thể)
- **Tốc độ tra cứu quy trình vận hành:** Giảm thời gian tìm đúng điều khoản xử lý sự cố từ **`10 – 20 phút/lần`** (mở lục 5–6 file Drive/Word và hỏi đồng nghiệp) xuống còn **`< 15 giây`** (hỏi + bấm mở ngay đoạn trích gốc).
- **Giảm tỷ lệ sai sót quy chuẩn / bản địa hóa:** Trong khâu rà soát tài liệu/nội dung theo SOP & Glossary, giảm tỷ lệ sót lỗi dùng sai thuật ngữ khóa hoặc áp nhầm ngưỡng quy định cũ từ **`~10 – 15%`** (khi đọc bằng mắt lúc mệt cuối ngày) xuống **`< 2%`**.
- **Chi phí vận hành cực thấp:** Nhúng vector một bộ 200 trang tài liệu SOP bằng `text-embedding-3-small` chỉ tốn **`< $0.01`** một lần duy nhất (lưu trên Neon Free Tier `0 USD/tháng`), và mỗi lượt hỏi đáp tra cứu tốn **`~$0.001 – $0.003`** (~25 – 75 VNĐ/câu hỏi).

---

### NHÓM C. WORKFLOW AUTOMATION (Phân Loại Công Việc, Điều Phối Đa Tài Khoản/Dự Án, Theo Dõi SLA & Tổng Hợp)

#### 1. Bài toán thực tế
Khi quản lý song song nhiều hệ thống tài khoản, nhiều chiến dịch hoặc nhiều đầu mục vận hành mỗi ngày, yêu cầu công việc đổ về từ khắp nơi (tin nhắn chat, biên bản họp, báo cáo sự cố, lịch sự kiện tuần). Người điều phối tốn rất nhiều năng lượng nhận thức cho các thao tác lặp đi lặp lại: đọc hiểu yêu cầu thô → bóc thành các task nhỏ → gán đúng nhãn nhóm tài khoản (`account_tag`) và mức ưu tiên (`P0..P3`) → kiểm tra xem có trùng với task đang mở không → rà soát cuối ngày xem đầu việc nào sắp trễ SLA để nhắc nhở → cuối tuần ngồi gom trạng thái từng nhóm viết báo cáo tổng kết.

#### 2. Agent có thể làm gì
- Nhận biên bản họp tuần hoặc danh sách yêu cầu thô, đối chiếu với các `tasks` đang `TODO / IN_PROGRESS` trong Database để **phát hiện trùng lặp**, sau đó chuẩn hóa thành danh sách Task có đầy đủ tiêu đề hành động rõ ràng, mô tả tiêu chí hoàn thành, `account_tag`, `priority` và `due_at` đề xuất.
- Chạy định kỳ (hoặc theo lệnh) đọc trạng thái toàn bộ bảng `tasks` kết hợp code Python tính chính xác số giờ còn lại tới hạn chót, phân nhóm các đầu việc bị nghẽn (`BLOCKED`), quá hạn hoặc dồn quá tải vào một nhóm account.
- Tự động tổng hợp **Báo cáo Vận hành Ngày/Tuần** chia theo từng cụm tài khoản/dự án: việc đã xong (`DONE`), việc tồn đọng, rủi ro trễ hạn và dự thảo thông điệp nhắc việc ngắn gọn cho từng nhóm.

#### 3. Agent KHÔNG nên làm gì
- **Không tự ý xóa/hủy (`CANCELLED`) các Task đang chạy hoặc tự ý dời hạn chót của các đầu việc `P0`** mà không có xác nhận của người quản lý dự án.
- **Không dùng LLM để đếm số lượng bản ghi hay cộng trừ tỷ lệ % hoàn thành SLA** (LLM đếm danh sách dài rất hay lệch 1–2 đơn vị; việc đếm `COUNT(*) GROUP BY status, account_tag` bắt buộc thực hiện bằng câu truy vấn SQL trong PostgreSQL rồi mới đưa bảng số liệu đúng 100% cho LLM viết lời nhận xét!).
- **Không bắn thông báo spam liên tục** ra kênh chat của team mỗi khi có biến động nhỏ hoặc tự ý đánh giá hiệu suất nhân sự để kỷ luật/khen thưởng.

#### 4. Công nghệ sử dụng (Liên hệ trực tiếp các Module Board 01–05)
- **Board 01:** Schema bảng `tasks` có `account_tag`, `priority`, `due_at`, `parent_task_id`, `version` (Optimistic Locking chống ghi đè khi người và AI cùng cập nhật) và các truy vấn SQL `GROUP BY` thống kê KPI chính xác.
- **Board 02:** `Structured Output` chuyển đổi văn bản biên bản họp tự do thành mảng `list[CreateTaskItem]` hợp lệ 100% kiểu dữ liệu.
- **Board 03:** `PostgresSaver` lưu trạng thái phiên điều phối và `interrupt()` tạm dừng trước khi ghi hàng loạt thay đổi xuống bảng `tasks`.
- **Board 04:** `ExecutionHarness` kiểm soát quyền của `Executor Agent` trên bộ MCP tools `tasks.list_tasks`, `tasks.batch_create_tasks`, `tasks.update_task_status` và `files.write_workspace_report`, đồng thời ghi mọi thao tác tạo/sửa vào `tool_audit_logs` kèm `created_by_run_id`.
- **Board 05:** Kiểm thử tích hợp (`tests/e2e/`) đảm bảo tính Idempotency (mạng rớt retry lại không tạo nhân đôi 2 bộ task giống hệt nhau).

#### 5. Mức độ tự động hóa phù hợp
- **Kết hợp Cấp độ 1 (SQL thống kê SLA) + Cấp độ 3 (Workflow tổng hợp báo cáo định kỳ) + Cấp độ 4/5 (Agent bóc tách & điều phối biên bản họp có cổng duyệt):**
  - Rà soát tiến độ & xuất file báo cáo tóm tắt nội bộ: Tự động **95%**.
  - Khởi tạo lô công việc mới / tái phân bổ ưu tiên từ yêu cầu phức tạp: **Tự động soạn bản xem trước (Preview Diff) → Chờ 1 cú click `Approve` của bạn (100% kiểm soát)**.

#### 6. Khi nào bắt buộc cần Human Approval (`HITL Gate`)
- Khi tạo mới hàng loạt (`batch_create_tasks` từ `> 3 tasks` trở lên) hoặc bất kỳ task nào mang mức độ khẩn cấp **`P0`**.
- Khi thay đổi trạng thái sang `CANCELLED`, sửa `due_at` của task đã cam kết, hoặc trước khi đẩy tin nhắn cảnh báo/báo cáo tuần ra kênh làm việc chung của tập thể.

#### 7. Giá trị kinh tế / Năng suất đo lường được (KPI cụ thể)
- **Thời gian điều phối & làm báo cáo:** Tiết kiệm **`30 – 45 phút mỗi ngày`** (khâu bóc việc, gán nhãn, rà SLA) và **`1.5 – 2.0 giờ mỗi cuối tuần`** (khâu gom số liệu viết báo cáo tuần đa tài khoản) → **Thu hồi ~4.5 – 5.5 giờ làm việc/tuần (~20 giờ/tháng)**.
- **Giảm tỷ lệ rơi rớt đầu việc sau họp / quá hạn âm thầm:** Giảm các yêu cầu nằm quên trong tin nhắn chat không được chuyển thành task theo dõi từ `~15–20%` xuống **`< 3%`**.
- **Chi phí vận hành:** Mỗi lượt bóc tách biên bản họp + tạo batch tasks + tổng hợp báo cáo tốn **`~$0.005 – $0.015`** (~130 – 400 VNĐ); cả tháng chạy đều đặn mỗi ngày tốn chưa tới **`$1.50` (~38,000 VNĐ/tháng)** để đổi lấy ~20 giờ công quản lý chất lượng cao.

---

### NHÓM D. SOFTWARE & GAME DEVELOPMENT (Code/Architecture Review, Phân Tích GDD → Dev Tasks, QA Checklist & Bug Triage)

#### 1. Bài toán thực tế
Trong các đội phát triển phần mềm và Game Studio (Unity/C# hoặc Web/Backend), khoảng cách giữa tài liệu thiết kế tính năng (PRD / GDD), mã nguồn thực tế và đội kiểm thử QA thường gây ra rất nhiều lãng phí: GDD mô tả tính năng mới nhưng thiếu các trường hợp biên (edge cases: mất mạng giữa chừng, bấm đúp nút mua vật phẩm, màn hình tai thỏ 20:9, quên hủy đăng ký event gây `MissingReferenceException`); lập trình viên mất thời gian dò xem tính năng mới ảnh hưởng tới những script/module cũ nào; QA viết test cases thủ công dễ bỏ sót luồng phụ, còn bug reports gửi về thì thiếu log chuẩn hóa hoặc trùng lặp nhiều lần.

#### 2. Agent có thể làm gì
- **Đối chiếu PRD / GDD với Cấu trúc Codebase hiện tại:** Tra cứu tài liệu thiết kế và Coding Convention trong `pgvector`, đồng thời đọc cây thư mục và chữ ký class/interface (ví dụ qua `UnityProjectMCPServer` đọc C# scripts/MonoBehaviours) để phân rã tính năng mới thành danh sách Dev Tasks cụ thể gắn rõ các file/module dự kiến bị tác động.
- **Hỗ trợ QA/QC & Sinh Kịch bản Kiểm thử (Test Case & Edge-Case Generator):** Từ đặc tả gameplay/API, tự động sinh danh sách kịch bản test bao phủ luồng chính (Happy Path), luồng biên (Boundary/Race Conditions, multi-touch, vòng đời object) và tiêu chí nghiệm thu rõ ràng.
- **Chuẩn hóa & Phân loại Bug Reports (Bug Triage Assistant):** Đọc mô tả lỗi lộn xộn kèm stack trace / console log, đối chiếu kho lịch sử lỗi đã biết để gom nhóm bug trùng, khoanh vùng file nghi vấn trong codebase và trích xuất phiếu Bug chuẩn (`Steps to Reproduce`, `Expected`, `Actual`, `Suspected Component`, `Severity`).
- **Hỗ trợ Review Tài liệu Kỹ thuật & Convention:** Kiểm tra PR diff hoặc file cấu hình (như `.meta` GUID / YAML reference, schema API) để cảnh báo sớm lỗi thiếu tham chiếu hoặc vi phạm quy ước đặt tên/xử lý lỗi.

#### 3. Agent KHÔNG nên làm gì
- **Không tự động merge code vào nhánh `main`, không tự ý sửa trực tiếp hàng chục file source code/prefab sản phẩm hay kích hoạt bản build phát hành** mà không qua lập trình viên review và bộ Automated Tests (`pytest` / Unity EditMode Tests) xanh 100%.
- **Không phán xét "code không có bug" chỉ bằng cách đọc văn bản bằng LLM:** Việc xác nhận code chạy đúng bắt buộc phải dựa trên trình biên dịch (Compiler), Linter và Test Runner thật sự thực thi.
- **Không tự ý đóng (`CLOSE / WONTFIX`) các phiếu báo lỗi của khách hàng/QA** chỉ vì Agent đoán là lỗi trùng.

#### 4. Công nghệ sử dụng (Liên hệ trực tiếp các Module Board 01–05)
- **Board 01:** REST API, Git workflow, viết Unit/Integration Tests bằng `pytest` để hiểu rõ tiêu chuẩn kiểm chứng phần mềm tự động.
- **Board 02:** RAG trên kho tài liệu kỹ thuật (GDD, API Spec, Coding Standards, Post-mortem lỗi cũ) + Structured Output cho phiếu `BugReportSchema` và `QATestCaseSchema`.
- **Board 03:** Agent Loop biết đọc stack trace → tự xác định tên file xuất hiện trong traceback → gọi tool đọc đúng hàm đó để phân tích nguyên nhân gốc rễ (Root-Cause Hypothesis).
- **Board 04:** Kiến trúc `FastMCP` tách rời (`UnityDevMCPServer` hoặc Repo Reader MCP) cấp quyền **`READ-ONLY` 100%** trên mã nguồn sản phẩm qua `ExecutionHarness Sandbox`, kết hợp `Reviewer Agent` đối chiếu chéo với tiêu chuẩn kỹ thuật.
- **Board 05:** Quy trình đánh giá hồi quy (`Regression Eval`) trên tập 20 stack traces/GDD mẫu để đo độ chính xác khoanh vùng lỗi trước khi dùng cho dự án thật.

#### 5. Mức độ tự động hóa phù hợp
- **Cấp độ 3 & Cấp độ 4/5 ở vai trò Kỹ sư Phụ tá Chuyên sâu (`Read-Only Analysis & Draft Generation` — ~70–80% khâu chuẩn bị):** Hệ thống tự động 100% ở khâu đọc tài liệu + quét tĩnh cấu trúc dự án + sinh bản nháp Dev Plan / QA Checklist / Bug Triage; **0% tự ý ghi đè vào nhánh code sản phẩm** (mọi thay đổi code/ticket chính thức đều do Developer/QA Lead chốt).

#### 6. Khi nào bắt buộc cần Human Approval (`HITL Gate`)
- Trước khi **đẩy danh sách Dev Tasks hoặc QA Tickets chính thức lên bảng quản lý dự án của team** (Jira / Linear / bảng `tasks` chung).
- Trước bất kỳ thao tác nào **ghi file cấu hình, tạo patch code hoặc đánh dấu gộp (merge duplicate) các bug tickets đang mở**.

#### 7. Giá trị kinh tế / Năng suất đo lường được (KPI cụ thể)
- **Tốc độ lập kế hoạch kỹ thuật & thiết kế QA Checklist cho mỗi tính năng/sprint:** Giảm từ **`3.0 – 4.0 giờ`** xuống **`35 – 45 phút`** rà soát tinh chỉnh (tiết kiệm **~75% thời gian chuẩn bị đầu sprint**).
- **Tốc độ phân loại & khoanh vùng Bug (Triage Time):** Giảm thời gian đọc log, lọc trùng và tìm đúng script chịu trách nhiệm cho mỗi đợt 20–30 bug reports từ **`2.5 giờ`** xuống **`25 phút`**, đồng thời tăng độ bao phủ các kịch bản test góc khuất (edge cases) thêm **`30 – 40%`** trước khi bản build tới tay người dùng cuối.
- **Chi phí Token vs. Giờ công Kỹ sư:** Một phiên phân tích đặc tả tính năng + quét cấu trúc liên quan + sinh bộ 25 QA test cases tốn **`~$0.02 – $0.04`** (~500 – 1,000 VNĐ), cực kỳ nhỏ so với chi phí giờ công của Developer và QA Engineer.

---

### NHÓM E. PERSONAL PRODUCTIVITY (Quản Lý Tri Thức Cá Nhân, Mục Tiêu, Lập Kế Hoạch Học Tập/Dự Án & Tự Động Hóa Việc Lặp)

#### 1. Bài toán thực tế
Với một người vừa đi làm toàn thời gian (09:30–18:00), vừa duy trì kỷ luật thể chất, vừa theo đuổi lộ trình chuyển ngành kỹ thuật cường độ cao hoặc quản lý nhiều dự án cá nhân, kẻ thù lớn nhất là **sự phân mảnh ngữ cảnh (Context Switching Overhead)**: ghi chú kiến thức đọc ban ngày nằm một nơi, lỗi gặp phải tối qua nằm một chỗ, danh sách việc cần làm tuần này bị trôi khi công việc công ty phát sinh đột xuất. Mỗi tối ngồi vào bàn lúc 21:15 nếu mất 25 phút chỉ để nhớ lại *"Hôm qua mình đang làm dở chỗ nào, tài liệu nào hôm trưa vừa đọc liên quan tới lỗi này?"* thì quỹ giờ Deep Work quý giá bị bào mòn nghiêm trọng.

#### 2. Agent có thể làm gì
- Quản lý **Kho Tri Thức Kỹ Thuật & Ghi Chú Dự Án Cá Nhân (`Second Brain RAG`)**: Nạp toàn bộ ghi chú học tập Markdown, lỗi đã gỡ thành công (Troubleshooting Logs), snippet kiến trúc và tài liệu dự án để khi bạn hỏi *"Lần trước mình xử lý lỗi Neon connection pool timeout trong pytest như thế nào?"*, hệ thống trả về ngay đúng ghi chú của chính bạn trong 3 giây.
- **Lập kế hoạch Tuần/Ngày Thích ứng Quỹ giờ (`Adaptive Timeboxed Planner`):** Đọc danh sách các Task tồn đọng theo nhãn `P0 / P1 / P2` cùng quỹ giờ khả dụng thực tế của tuần đó (ví dụ tuần bận đột xuất chỉ còn `9 giờ` thay vì `16 giờ`), tự động đề xuất lịch phân bổ `Micro-Slice 45–90 phút` giữ chắc 100% `P0` và dời `P2` hợp lý.
- Tự động tổng hợp **Nhật ký Tiến độ Cuối Tuần (`Weekly Retrospective`)** từ lịch sử các tasks đã hoàn thành, số giờ thực tế và các vướng mắc (`BLOCKED`) để bạn nhìn rõ tốc độ tiến bộ thật sự mà không mất công ngồi cộng sổ tay.

#### 3. Agent KHÔNG nên làm gì
- **Tuyệt đối KHÔNG học hộ, KHÔNG tự gõ code bài tập nền tảng hộ bạn (đặc biệt ở Board 01–03) và KHÔNG tự đánh dấu hoàn thành các cột mốc năng lực** khi bạn chưa tự tay vượt qua bài kiểm tra thực hành.
- **Không biến hệ thống quản lý cá nhân thành một "mê cung cấu hình phức tạp"** khiến bạn tốn 5 tiếng tinh chỉnh công cụ năng suất chỉ để tiết kiệm 15 phút làm việc thật (bẫy *Productivity Procrastination*).
- **Không tự động kết nối đọc toàn bộ email cá nhân nhạy cảm, tài khoản ngân hàng hay mật khẩu** — mọi dữ liệu nạp vào workspace cá nhân phải có biên giới rõ ràng và đã lọc thông tin bí mật.

#### 4. Công nghệ sử dụng (Liên hệ trực tiếp các Module Board 01–05)
- **Chính dự án `Personal Workforce` bạn xây dựng được dùng để phục vụ trực tiếp cho bản thân bạn (*Dogfooding*):**
  - **Board 01 (`v0.1`):** Dùng ngay API `tasks` & `workspaces` để quản lý chính các Task học tập `P0/P1/P2` của lộ trình 24 tuần!
  - **Board 02 (`v0.2`):** Nạp toàn bộ ghi chú học tập, sổ tay SQL/FastAPI/LangGraph của chính bạn vào `pgvector` để tra cứu tức thì có dẫn nguồn.
  - **Board 03 (`v0.3`):** Dùng Single Agent lên lịch điều chỉnh tuần học khi công việc bận đột xuất, có bước xác nhận của bạn trước khi cập nhật lại lịch `due_at`.
  - **Board 04–05 (`v0.4 → v1.0`):** Gắn `FastMCP` đọc thư mục ghi chú Markdown cục bộ an toàn trong Sandbox và xuất báo cáo review tiến độ tuần tự động, theo dõi tổng chi phí API học tập cả tháng trên `Langfuse` luôn nằm gọn dưới `$5/tháng`.

#### 5. Mức độ tự động hóa phù hợp
- **Cấp độ 2 (Tra cứu sổ tay tri thức cá nhân) & Cấp độ 3 (Workflow tổng hợp review cuối tuần & chuẩn bị `Resume Breadcrumb` buổi tối):** Giữ kiến trúc thật gọn, phản hồi nhanh `< 5 giây`, tự động hóa 90% khâu gom thông tin và gợi ý lịch, còn quyền chốt cam kết làm việc gì trong tối nay luôn thuộc về bạn.

#### 6. Khi nào bắt buộc cần Human Approval (`HITL Gate`)
- Khi **dời lịch hạn chót (`due_at`) của các cột mốc bắt buộc `P0` hoặc thay đổi mục tiêu tuần** (buộc bản thân phải nhìn thẳng vào lý do dời lịch và xác nhận có ý thức, không để AI âm thầm trượt deadline hộ mình!).
- Khi ghi đè hoặc lưu trữ (`ARCHIVE`) các file tổng kết/ghi chú quan trọng trong thư mục dự án.

#### 7. Giá trị kinh tế / Năng suất đo lường được (KPI cụ thể)
- **Giảm thời gian khởi động lại ngữ cảnh mỗi buổi tối (`Context Recovery Time`):** Từ **`15 – 25 phút`** loay hoay mở lại file và lục tìm tài liệu xuống còn **`< 3 phút`** — giúp bảo toàn trọn vẹn khung giờ vàng `21:15 – 23:00` (cộng dồn tiết kiệm **`~1.5 – 2.0 giờ Deep Work thực chất mỗi tuần`**, tương đương thêm được ~50 giờ gõ code chất lượng cao trong 6 tháng!).
- **Giá trị kép lớn nhất ("Dogfooding Advantage" khi đi phỏng vấn):** Khi ngồi trước Hội đồng Tuyển dụng tại TP.HCM, bạn không trình bày một đề tài giả định lấy trên mạng — bạn mở trực tiếp hệ thống `Personal Workforce v1.0` mà **chính bạn đã dùng hàng ngày suốt nhiều tháng để quản lý tri thức, vận hành công việc và theo dõi độ chính xác qua từng bản nâng cấp `v0.1 → v1.0`**. Sự thấu hiểu từng góc khuất thực tế, từng con số latency và từng dòng log lỗi của một người trực tiếp dùng sản phẩm mình viết ra là bằng chứng thuyết phục nhất đối với mọi Tech Lead.
