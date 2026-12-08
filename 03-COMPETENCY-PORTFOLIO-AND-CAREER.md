# MA TRẬN NĂNG LỰC, HỒ SƠ ỨNG TUYỂN TP.HCM & LỘ TRÌNH 2027–2029 (`SECTION H · I · J`)
> Thuộc hệ thống [00-MASTER-ROADMAP.md](./00-MASTER-ROADMAP.md) — Đo lường năng lực qua sản phẩm thực tế, không đo bằng số giờ xem video.

---

## SECTION H – COMPETENCY MATRIX (HỆ THỐNG ĐÁNH GIÁ 12 NHÓM NĂNG LỰC)

### H.1. Thang Đo Chuẩn Hóa (`PART 11` & `PART 16.6`)
- **`Level 0` (Chưa biết)**: Chưa tiếp xúc hoặc chỉ nghe tên thuật ngữ.
- **`Level 1` (Hiểu khái niệm)**: Giải thích đúng bản chất, mục đích và giới hạn kỹ thuật bằng lời của mình (nhưng chưa tự gõ code được).
- **`Level 2` (Làm theo hướng dẫn)**: Đọc tài liệu/bài mẫu và triển khai lại được tính năng tương tự, tự gỡ được lỗi cú pháp cơ bản.
- **`Level 3` (Tự triển khai độc lập — Chuẩn Junior Thực Chiến)**: Nhận bài toán mới, tự phân rã module, tự code từ trang trắng (tra Official Docs khi cần), viết test kiểm chứng và giải thích trọn vẹn luồng chạy.
- **`Level 4` (Thiết kế, Đánh giá & Tối ưu — Chuẩn Mid/Senior)**: So sánh nhiều phương án kiến trúc, đo lường định lượng trade-offs (latency/cost/accuracy/security), tối ưu điểm nghẽn trên Production.

> **Nguyên tắc vàng**: Để đi ứng tuyển Junior AI Agent / Application Engineer sau 6 tháng, bạn **không cần đạt Level 4 ở mọi thứ**, mà phải đạt **`Level 3` vững chắc ở 9 nhóm cốt lõi** và **`Level 2.5 – 3` ở 3 nhóm vận hành Production**, tuyệt đối không còn nhóm nào nằm ở `Level 0–1`.

### H.2. Bảng Ma Trận 12 Nhóm Năng Lực (Đã hiệu chuẩn theo điểm xuất phát `/grill-me`)

| # | Nhóm Năng Lực | Current Level *(Thực tế đầu vào)* | Target Level *(Sau 24 tuần)* | Bằng chứng Sản phẩm bắt buộc (`Evidence`) | Phương pháp Kiểm định (`Assessment Method`) | Tiêu chuẩn Hoàn thành (`Completion Criteria`) |
|---|---|---|---|---|---|---|
| **1** | **Programming (Python Core & Testing)** | **Level 0.5 – 1**<br>*(Hiểu khái niệm OOP/Event từ Unity C#, nhưng Python mới & cơ tay code thuần đang yếu)* | **Level 3** | Mã nguồn `src/personal_workforce/domain/` & `tests/unit/`: sử dụng chuẩn `dict/list/set`, OOP phân lớp, Type Hints 100%, `Pydantic v2`, `asyncio`, Exception custom và `pytest`. | • Chạy `pytest` pass 100%.<br>• **Live Twist Test**: Mentor đổi yêu cầu lọc/biến đổi JSON phức tạp, bạn tự code tay trong 20 phút (tắt AI). | Không dùng `Any` bừa bãi; tự viết hàm xử lý dữ liệu lồng nhau, bắt lỗi tường minh và viết được ít nhất 25 unit tests độc lập. |
| **2** | **Backend Engineering (HTTP & FastAPI)** | **Level 0.5**<br>*(Từng chạm nhẹ Gin/REST nhưng chưa nắm hệ thống)* | **Level 3** | Tầng `api/` của `Personal Workforce v0.1 → v1.0`: RESTful endpoints, Dependency Injection, Pydantic Request/Response, Status Codes chuẩn, API Key/Bearer Auth cơ bản, SSE Streaming. | • Test tích hợp bằng `httpx.AsyncClient` trong `pytest`.<br>• Mentor hỏi vặn vòng đời 1 HTTP Request từ Client → Middleware → Router → Service → DB. | Thiết kế & tự code được CRUD + Streaming API không lỗi 500 ngầm; trả lời đúng HTTP status (`200/201/400/401/403/404/422/429/500`). |
| **3** | **Database Engineering (SQL & PostgreSQL)** | **Level 0.5**<br>*(Xem như xây lại từ đầu)* | **Level 3** *(vừa đủ chuẩn cho AI App)* | Schema trên **Neon PostgreSQL**: 8 bảng có PK, FK, `JOIN`, B-Tree Index, `HNSW` Vector Index, `JSONB`, Alembic migrations và `Transaction` rollback an toàn. | • Tự viết 5 câu truy vấn SQL thuần (có `JOIN`, `GROUP BY`, lọc `JSONB`) không dùng ORM.<br>• Kiểm tra `EXPLAIN` cơ bản & tính toàn vẹn khi 1 bước ghi lỗi. | Giải thích rõ vì sao tách bảng như vậy, khi nào cần Transaction, cách tránh lỗi N+1 cơ bản và chạy migration lên/xuống trơn tru. |
| **4** | **LLM Engineering** | **Level 1.5**<br>*(Đã dùng LLM/Prompt nhiều trong việc thật, chưa kiểm soát ở tầng SDK/Code)* | **Level 3 – 3.5** | Module `llm/`: tích hợp OpenAI SDK (và fallback provider), `Structured Outputs` bằng Pydantic, `Tool/Function Calling`, `Streaming`, đếm token & tính chi phí USD từng lần gọi. | • Bộ test kiểm tra trường hợp LLM từ chối, trả thiếu tham số hoặc timeout.<br>• Giải thích trade-off chọn model (`mini` vs `reasoning`), temperature, context window. | Tự đóng gói `LLMClient` sạch, ép output khớp 100% Pydantic Schema, xử lý rate-limit (`429`) có exponential backoff. |
| **5** | **RAG & Knowledge Engineering** | **Level 1**<br>*(Hiểu ý tưởng nạp tài liệu cho AI)* | **Level 3** | Module `rag/` trong `v0.2+`: parser tài liệu SOP/Bản địa hóa, Chunking có overlap & metadata, Embedding, truy vấn `pgvector` kết hợp lọc `workspace_id`, Reranking nhẹ và trả lời kèm **Citation chính xác**. | • Chạy bộ 20 câu hỏi kiểm thử trên kho SOP thật (gồm cả câu hỏi **không có trong tài liệu** để xem hệ thống có bịa không). | `Hit Rate@5 >= 80%` trên tập tài liệu thử nghiệm; 100% câu trả lời có dẫn nguồn `doc_id + chunk_index`; từ chối trả lời khi không đủ bằng chứng. |
| **6** | **Agent Engineering (Single Agent)** | **Level 1.5**<br>*(Hiểu khái niệm Agent/Sub-agent, chưa tự code vòng lặp)* | **Level 3.5** | • Bản 1: `Pure Python Agent Loop` tự viết 100%.<br>• Bản 2: `LangGraph StateGraph` trong `v0.3` có Planning, Task Decomposition, `PostgresSaver` Checkpointer và `interrupt()` chờ duyệt. | • So sánh trực tiếp dòng code Pure Python của bạn với Node/Edge trong LangGraph.<br>• Demo ngắt tiến trình giữa chừng, khởi động lại server và `resume` đúng bước đang chờ duyệt. | Phân biệt rạch ròi khi nào dùng Workflow tĩnh vs Agent; vòng lặp có `max_steps` chống treo vô tận; state lưu bền vững trong Postgres. |
| **7** | **Multi-Agent & Orchestration** | **Level 1.5**<br>*(Đã tìm hiểu mô hình điều phối đội làm game)* | **Level 3** | Hệ thống `Supervisor + Specialist Agents` (`Research`, `Analyst`, `Planner`, `Executor`, `Reviewer`) trong `v0.4`: hỗ trợ cả chạy tuần tự, chạy song song và cô lập context từng Agent. | • Soi trace trên Langfuse: kiểm tra lượng token truyền khi `Handoff` giữa Supervisor và Sub-agent có bị phình rác không.<br>• Test kịch bản 1 Sub-agent thất bại. | Không nhồi toàn bộ lịch sử chat thô cho mọi Sub-agent; tách biệt rõ trách nhiệm từng Agent; hệ thống tự phục hồi hoặc báo lỗi gọn khi 1 nhánh gãy. |
| **8** | **MCP (Model Context Protocol)** | **Level 1**<br>*(Biết sự tồn tại của MCP tools)* | **Level 3** | `mcp_server/` viết bằng `FastMCP` (`mcp v2.x`): cung cấp chuẩn `Tools`, `Resources` và `Prompts` dùng chung, nối vào hệ thống Agent qua MCP Client có kiểm tra quyền. | • Kết nối chính MCP Server bạn viết vào cả ứng dụng `Personal Workforce` lẫn 1 MCP Inspector/Client độc lập để gọi thử. | Phân biệt đúng khi nào phơi dữ liệu thành `Resource` (đọc ngữ cảnh) vs `Tool` (hành động có tham số/side-effect); validate chặt đầu vào. |
| **9** | **Harness Engineering** *(Trọng tâm mũi nhọn)* | **Level 1.5**<br>*(Có trực giác sử dụng Harness rất tốt)* | **Level 3.5** | Module `harness/` trong `v0.4–v1.0`: `Context/Instruction Loader`, `RBAC Tool Permissions`, `Filesystem Sandbox` (chống `../`), `Pre/Post Hooks`, `Checkpoint & HITL Approval`, `Budget/Step Cap`, `Retry/Recovery` và `tool_audit_logs`. | • **Red-Team Test của Mentor**: Mentor cố tình bơm lệnh vượt quyền (ví dụ ép `Research Agent` gọi tool xóa task hoặc đọc file ngoài sandbox) xem Harness có chặn đứng không. | 100% lệnh gọi tool đi qua lớp Harness; chặn 100% hành vi vượt quyền/vượt ngân sách token; phân biệt chuẩn xác 6 khái niệm `Agent/Tool/Framework/Orchestrator/Harness/Runtime`. |
| **10** | **Evaluation (Đánh giá Chất lượng AI)** | **Level 0.5**<br>*(Chưa xây hệ thống chấm điểm tự động)* | **Level 3** | Thư mục `evals/` + `Golden Dataset` (30–50 cases nghiệp vụ thật) + script chấm tự động (Deterministic Tool/Schema Metrics + `DeepEval` Faithfulness/Relevance) + `EVALUATION-REPORT.md`. | • Thay đổi thử Prompt hoặc Chunk size → chạy lại lệnh eval → so sánh bảng điểm trước/sau bằng con số cụ thể. | Đánh giá chất lượng hệ thống bằng bảng số liệu định lượng (Pass rate, Faithfulness, Avg Cost, P95 Latency) thay vì nói cảm tính *"em thấy AI trả lời khá hay"*. |
| **11** | **Production, Observability & Security** | **Level 0.5**<br>*(Từng chạm nhẹ Docker, chưa vận hành AI App)* | **Level 2.5 – 3** | Tích hợp `Langfuse Cloud`, bộ lọc chống `Indirect Prompt Injection` từ tài liệu ngoài, `Dockerfile` multi-stage nhẹ, GitHub Actions CI chạy `pytest` và bản Live Deploy trên Cloud. | • Mở URL chạy thật trên Cloud + mở Dashboard Langfuse giải thích chi phí & độ trễ của 1 phiên chạy Multi-Agent.<br>• Test 3 mẫu tài liệu cài bẫy Prompt Injection. | Container build gọn, không lộ API Key trong git, có rate-limit/budget cap bảo vệ ví tiền, có link live hoạt động ổn định khi nhà tuyển dụng bấm thử. |
| **12** | **System Design & Business Translation** | **Level 1.5 – 2**<br>*(Hiểu nỗi đau vận hành thật ở công ty)* | **Level 3** | Tài liệu `ARCHITECTURE.md` + khả năng nhận 1 đề bài nghiệp vụ mới bất kỳ (E-commerce, HR, Media, CSKH) và vẽ ra kiến trúc AI phù hợp trong 15 phút. | • **Mock System Design Interview** (Tuần 23–24): Mentor ra đề bài doanh nghiệp mới, bạn vẽ sơ đồ luồng, chỉ rõ chỗ nào dùng code thường, chỗ nào dùng RAG/Agent, chỗ nào đặt Human Approval và ước tính chi phí. | Không lạm dụng Multi-Agent cho bài toán CRUD/Workflow đơn giản; tính được chi phí ước lượng trên mỗi 1,000 tác vụ và chỉ rõ rủi ro lỗi + phương án fallback. |

---

## SECTION I – PORTFOLIO & JOB READINESS (CHUẨN BỊ ỨNG TUYỂN THỰC CHIẾN TẠI TP.HCM)

### I.1. Technical Readiness Checklist (Danh sách tự kiểm trước ngày nộp CV đầu tiên)
Bạn chỉ bắt đầu chiến dịch rải CV chính thức khi tự tay tích `[x]` đủ 12 chốt kỹ thuật sau:
- [ ] **Python**: Giải thích & tự code được `async/await`, `list/dict comprehension`, class/interface, decorator cơ bản, exception handling và `Pydantic v2` model validator mà không bật AI.
- [ ] **Backend (`FastAPI`)**: Tự dựng được router, dependency injection (`Depends`), middleware logging/error, xác thực API Key/JWT cơ bản và Server-Sent Events (SSE) streaming.
- [ ] **Database (`PostgreSQL`)**: Viết tay mượt các câu `SELECT ... JOIN ... WHERE ... GROUP BY`, hiểu B-Tree Index vs HNSW Index, quản lý migration bằng Alembic và xử lý `Transaction` an toàn.
- [ ] **LLM API**: Nắm chắc cơ chế Token, Context Window, System/User/Assistant/Tool messages, Structured Output, tính tiền input/output tokens và xử lý lỗi `429/500/Timeout`.
- [ ] **RAG**: Giải thích rõ tại sao chọn kích thước chunk + overlap đó, cách kết hợp lọc metadata SQL (`workspace_id`, `doc_type`) với tìm kiếm vector `pgvector` và ép LLM trích dẫn nguồn.
- [ ] **Agent**: Vẽ và code lại được vòng lặp `Single Agent` bằng 50 dòng Python thuần trên bảng trắng; giải thích rõ `State`, `Node`, `Conditional Edge`, `Checkpointer` trong `LangGraph`.
- [ ] **Tool Calling**: Thiết kế được Tool có tên rõ nghĩa, docstring chuẩn, Pydantic schema chặt, trả về thông báo lỗi có tính hướng dẫn để LLM tự sửa tham số khi gọi sai.
- [ ] **Multi-Agent**: Giải thích được tại sao dùng `Supervisor Pattern`, cách chia sẻ/cô lập State giữa các Sub-agents để không bùng nổ chi phí token.
- [ ] **MCP**: Tự chạy và demo được `FastMCP Server` tách biệt cung cấp Tools & Resources cho Agent Client.
- [ ] **Testing**: Bộ `pytest` có cả Unit Test (dùng fake/mock LLM chạy trong vài giây, tốn $0) và Integration Test nối DB thật.
- [ ] **Evaluation**: Có bảng kết quả chạy trên >= 30 test cases thật, giải thích được từng trường hợp hệ thống làm sai (failure analysis) và cách bạn đã cải thiện điểm số qua 2 lần lặp.
- [ ] **Deployment & Security**: Ứng dụng đóng gói trong `Dockerfile` sạch, chạy live trên Cloud, nối `Langfuse` xem được trace thật và có chốt chặn Prompt Injection + Human Approval.

### I.2. Tiêu Chuẩn Nghiệm Thu Portfolio (`Personal Workforce v1.0` — Đủ 10 Hạng Mục Bắt Buộc)

Kho GitHub chính của bạn (`personal-workforce-ai`) sẽ đóng vai trò **"Bằng Đại học CNTT thực chiến"** chứng minh năng lực trước Tech Lead. Repo bắt buộc hoàn thiện đủ 10 thành phần:

| # | Thành phần Portfolio | Tiêu chuẩn đạt chuẩn Kỹ sư (Không làm kiểu đồ án sinh viên) |
|---|---|---|
| **1** | **Project Overview** | Tóm tắt trong 10 dòng đầu README: hệ thống giải quyết bài toán gì, giá trị định lượng đạt được, link Live API Docs (`/docs`) và ảnh/GIF luồng chạy thật. |
| **2** | **Problem Statement** | Mô tả bài toán thực tế từ trải nghiệm vận hành (nghiên cứu đối thủ tốn hàng giờ, tra cứu quy chuẩn SOP/Bản địa hóa dễ sót luật, điều phối công việc đa dự án thiếu kiểm soát rủi ro khi AI tự ý ghi dữ liệu). |
| **3** | **Architecture Diagram** | Sơ đồ Mermaid / Excalidraw sắc nét thể hiện tách bạch 5 tầng: `FastAPI` → `ExecutionHarness` → `LangGraph Supervisor & Agents` → `FastMCP Tool Server` → `PostgreSQL + pgvector` & `Langfuse`. |
| **4** | **Technical Documentation** | Thư mục `docs/` gồm: `01-architecture-decisions.md` (ADR: tại sao chọn `pgvector` thay vì Vector DB rời, tại sao chọn `LangGraph`, ranh giới `Harness` vs `Orchestrator`), `02-database-schema.md`, `03-harness-security.md`. |
| **5** | **Clean Source Code** | Phân chia thư mục chuẩn package Python (`uv`/`pyproject.toml`), 100% có Type Hints, không có file rác/notebook lộn xộn ở nhánh `main`, lịch sử Git commit rõ ràng theo từng Version `v0.1 → v1.0`. |
| **6** | **README Chuẩn Song Ngữ / Tiếng Anh Gọn Sạch** | Hướng dẫn cài đặt chạy lại trong 5 dòng lệnh (`uv sync`, `.env.example`, `alembic upgrade head`, `pytest`, `uvicorn`), kèm ví dụ `curl` gọi thử từng tính năng. |
| **7** | **Demo Video (3–5 Phút — Vũ khí tối thượng vượt vòng CV)** | Quay màn hình thuyết minh tiếng Việt gãy gọn: (1) Vấn đề thực tế → (2) Gửi tác vụ phức tạp → (3) Agent tra RAG có trích dẫn + lập kế hoạch → (4) Lớp **Harness** chặn lại chờ **Human Approval** → (5) Bấm duyệt, ghi DB & mở **Langfuse Trace** soi token/cost thật! |
| **8** | **Evaluation Report (`docs/04-evaluation-report.md`)** | Bảng số liệu thật trên 30–50 kịch bản Golden Dataset: so sánh giữa `Baseline (v0.2 đơn giản)` và `v1.0 (có Rerank + Harness + Reviewer)` về độ chính xác chọn Tool, độ trung thực RAG (Faithfulness), chi phí trung bình (`$/run`) và độ trễ (`Latency`). |
| **9** | **Known Limitations (Giới hạn kỹ thuật trung thực)** | Ghi thẳng các giới hạn hiện tại (ví dụ: độ trễ khi chạy tuần tự 4 bước ~8–12s, giới hạn xử lý bảng biểu PDF quá phức tạp, ngưỡng scale của HNSW trên gói Postgres nhỏ) — đây là dấu hiệu khiến Senior Engineer nhận ra bạn hiểu thật hệ thống! |
| **10** | **Future Improvements** | Hướng nâng cấp hợp lý về mặt kỹ thuật (ví dụ: tách hàng đợi worker Redis cho tác vụ >60s, semantic caching giảm 30% chi phí, hybrid search BM25 + Vector). |

---

### I.3. Bộ Câu Hỏi Phỏng Vấn Cấp Độ Junior (11 Chủ Đề Trọng Tâm)

> **Cách luyện tập ở Tuần 22–24**: Bạn phải tự trả lời miệng trôi chảy các câu hỏi dưới đây bằng ngôn ngữ của mình và dẫn chứng trực tiếp từ dòng code trong `Personal Workforce`:

1. **Python Interview**:
   - *Cơ bản*: Sự khác biệt giữa `list`, `tuple`, `set`, `dict` về độ phức tạp truy xuất $O(1)$ vs $O(n)$? Khi nào dùng `dataclass` vs `Pydantic BaseModel`?
   - *Thực chiến*: `async def` và `def` trong Python hoạt động khác nhau thế nào trên Event Loop? Nếu bên trong một hàm `async def` bạn vô tình gọi `time.sleep(5)` hoặc một thư viện HTTP đồng bộ (`requests.get`) thì chuyện gì xảy ra với toàn bộ server FastAPI?
2. **Backend Fundamentals**:
   - *Cơ bản*: Phân biệt `POST`, `PUT`, `PATCH` và khái niệm **Idempotency** (tính lũy đẳng — gọi lại 2 lần không tạo ra 2 bản ghi trùng). Tại sao Idempotency cực kỳ quan trọng khi Agent tự động `retry` một lời gọi API?
   - *Thực chiến*: Khi người dùng gọi endpoint chạy Agent mất 15 giây, bạn thiết kế giao tiếp HTTP thế nào (SSE Streaming vs Polling Job ID) để client không bị đơ hoặc đứt kết nối?
3. **SQL & Database Fundamentals**:
   - *Cơ bản*: Phân biệt `INNER JOIN` và `LEFT JOIN`. Khi nào một cột nên đánh `Index`, và đánh quá nhiều Index gây hại gì?
   - *Thực chiến*: Nếu `Executor Agent` cần cập nhật trạng thái Task đồng thời ghi 1 dòng vào `tool_audit_logs`, làm sao đảm bảo nếu bước ghi log lỗi thì Task không bị cập nhật dở dang (`ACID Transaction`)?
4. **LLM Fundamentals**:
   - *Cơ bản*: Token là gì? Tại sao truyền Context Window càng dài (dù chưa vượt trần 128k tokens) thì chất lượng suy luận của LLM vẫn có thể giảm (*Lost in the Middle*) đồng thời tăng độ trễ và chi phí?
   - *Thực chiến*: Làm thế nào bạn đảm bảo 100% đầu ra của LLM khớp với cấu trúc dữ liệu code Backend cần mà không bị gãy `json.loads()`?
5. **RAG (Retrieval-Augmented Generation)**:
   - *Cơ bản*: Nếu người dùng hỏi *"Tóm tắt toàn bộ thay đổi giữa phiên bản SOP tháng 1 và tháng 3"*, Top-K Vector Search đơn thuần (`k=3`) sẽ thất bại vì sao, và bạn xử lý bằng Metadata Filtering / cấu trúc tài liệu thế nào?
   - *Thực chiến*: Khi hệ thống RAG trả lời sai, làm sao bạn chẩn đoán lỗi nằm ở **khâu Truy xuất (Retrieval miss)** hay **khâu Sinh câu trả lời (Generation hallucination)**?
6. **Agent Architecture**:
   - *Cơ bản*: Hãy vẽ ra sự khác biệt giữa một **AI Workflow cố định (Prompt Chaining / Routing)** và một **Autonomous Agent**. Cho ví dụ một bài toán mà dùng Agent là sai lầm kỹ thuật?
   - *Thực chiến*: Trong `Personal Workforce v0.3`, làm thế nào bạn ngăn Agent rơi vào vòng lặp gọi đi gọi lại cùng một Tool bị lỗi đến cháy túi tiền API?
7. **Multi-Agent Orchestration**:
   - *Cơ bản*: Khi nào nên tách từ 1 Single Agent có 10 tools sang mô hình `Supervisor + các Sub-agents`?
   - *Thực chiến*: Khi `Supervisor` giao việc cho `Research Agent`, bạn truyền toàn bộ lịch sử hội thoại sang hay chỉ truyền một gói `TaskBrief` rút gọn? Tại sao?
8. **MCP (Model Context Protocol)**:
   - *Cơ bản*: MCP giải quyết vấn đề gì so với việc viết cứng hàm Python tool trực tiếp bên trong code của từng Agent? Phân biệt `Tools`, `Resources` và `Prompts` trong MCP.
   - *Thực chiến*: Khi Agent kết nối với một MCP Server, rủi ro bảo mật nào xảy ra nếu MCP Server trả về dữ liệu bên ngoài chưa được kiểm duyệt?
9. **Harness Engineering**:
   - *Cơ bản*: Hãy phân biệt rõ vai trò của `Agent`, `Orchestrator`, `Framework` và `Harness`.
   - *Thực chiến*: Hãy mô tả chính xác luồng `Human-in-the-loop` trong hệ thống của bạn: khi Agent muốn xóa/ghi đè dữ liệu quan trọng, trạng thái của nó được đóng băng lưu vào đâu, tiến trình Python có phải treo chờ người dùng bấm nút sau 2 tiếng không, và khi bấm Approve thì hệ thống khôi phục thực thi từ bước nào?
10. **Evaluation**:
    - *Cơ bản*: Vì đầu ra LLM không cố định từng chữ (`non-deterministic`), tại sao không thể chỉ dùng `assert response == "ABC"` như phần mềm truyền thống?
    - *Thực chiến*: Bạn đã xây dựng bộ `Golden Dataset` cho dự án của mình như thế nào? Khi nào bạn dùng kiểm tra tất định bằng code, và khi nào mới dùng `LLM-as-a-Judge`? Rủi ro của `LLM-as-a-Judge` là gì?
11. **System Design (Cấp độ Junior AI Engineer)**:
    - *Đề bài thực tế*: *"Công ty có 5,000 tài liệu quy trình & hợp đồng khách hàng, muốn xây một trợ lý nội bộ vừa tra cứu quy định vừa tự tạo phiếu công việc gửi sang hệ thống quản lý dự án. Hãy thiết kế kiến trúc v1 đơn giản, an toàn, chi phí thấp."* (Vận dụng trực tiếp kiến trúc `Personal Workforce` của bạn để trả lời!).

---

### I.4. Phân Tích Thị Trường & Đối Chiếu JD Thực Tế Tại TP.HCM (Khảo sát 2026)

Dựa trên khảo sát thực tế các tin tuyển dụng đang mở tại **TP.HCM** (trên *ITviec, LinkedIn Vietnam, TopCV* — tiêu biểu như các vị trí `Agentic AI Engineer (LLM, Python)` tại **NEXLAB IT Solutions**, `AI Engineer (LLM, MCP, Docker, Agent Workflow)` tại **Kobo Asia**, `AI Engineer (LLM/RAG)` tại **FPT Software**, cùng nhóm vị trí `AI Application / Automation Engineer` tại các Tech Studio & SME tại Quận 1, Quận 3, Tân Bình, Công viên Phần mềm Quang Trung):

#### 1. Bóc tách Yêu cầu Thực tế của Thị trường TP.HCM vs. Roadmap của Bạn

| Hạng mục Yêu cầu trên JD TP.HCM | Phân loại trên Thị trường | Mức độ phủ của Roadmap 6 tháng này | Nhận định thực tế |
|---|---|---|---|
| **Python (OOP, Async, Error Handling) + FastAPI + Git** | **Bắt buộc (Must-have — 95% JD)** | **Phủ 100%** (Board 01 → 05, rèn gõ tay từ gốc) | Khớp tuyệt đối. |
| **LLM API Integration, Prompting, Function/Tool Calling, Structured Output** | **Bắt buộc (Must-have — 95% JD)** | **Phủ 100%** (Board 02 → 05) | Khớp tuyệt đối. |
| **RAG Pipeline + Vector DB (`pgvector` / Qdrant / Pinecone)** | **Bắt buộc (Must-have — 85% JD)** | **Phủ 100%** (`PostgreSQL + pgvector` ở Board 02) | Đi sâu vào Metadata Filtering & Citation — thực tế hơn nhiều ứng viên chỉ biết gọi hàm mặc định của ChromaDB. |
| **Agentic Frameworks (`LangGraph` / LangChain) & Stateful Workflows** | **Bắt buộc ở JD Agent / Ưu tiên lớn ở JD GenAI** | **Phủ 100%** (Học sâu `LangGraph` ở Board 03–04 sau khi tự code Pure Python Loop) | Lợi thế cực lớn vì `LangGraph` đang là từ khóa được săn đón nhất cho hệ thống Agent doanh nghiệp. |
| **Docker & Triển khai Cloud cơ bản** | **Bắt buộc / Ưu tiên cao (80% JD)** | **Phủ 90% mức Junior** (Board 05: Dockerfile + CI + Cloud PaaS Deploy) | Đủ chuẩn Junior (chưa cần Kubernetes phức tạp). |
| **MCP (`Model Context Protocol`), Harness Guardrails & Automated Evaluation (`Langfuse` / `DeepEval`)** | **Điểm cộng tạo Khác biệt Đột phá (Differentiator)** | **Phủ sâu ở Board 04 & 05** | **Vũ khí giúp bạn vượt mặt 80% ứng viên Junior khác** (đa số ứng viên Junior chưa biết xây Evaluation Harness hay MCP Server chuẩn). |
| **Bằng Đại học CNTT / Khoa học máy tính & 1–2 năm kinh nghiệm SWE** | **Rào cản lọc CV ở Tập đoàn lớn / Outsourcing truyền thống** | **KHOẢNG TRỐNG CẦN CHIẾN LƯỢC BÙ ĐẮP** *(xem bên dưới)* | Bạn xuất thân trái ngành — không thể nộp CV thụ động kiểu truyền thống. |
| **Giao tiếp Tiếng Anh trôi chảy** | **Bắt buộc ở công ty FDI / Global Product; Không bắt buộc ở công ty nội địa / SME Việt** | **KHOẢNG TRỐNG TẠM THỜI Ở THÁNG THỨ 6** | Đọc hiểu kỹ thuật tốt là đủ cho nhóm công ty Việt Nam ở chặng đầu. |
| **Fine-tuning Open-source LLMs (PyTorch / LoRA / vLLM)** | **Nice-to-have (hoặc chỉ bắt buộc ở JD R&D ML)** | **Chủ động KHÔNG đưa vào 6 tháng** (Theo đúng `PART 14 Rule 7 & 8`) | 85% doanh nghiệp ứng dụng AI tại TP.HCM dùng Commercial/API Models + RAG + Agent chứ không tự train LLM. Bỏ qua để giữ trọn sự tập trung. |

#### 2. Chiến lược Ứng tuyển Vượt Rào Cản "Trái Ngành" Tại TP.HCM (Tuần 22–24)
1. **Cách viết CV "Hybrid Engineer" không bị loại oan**:
   - Không giấu việc xuất thân trái ngành, nhưng đặt tiêu đề CV rõ ràng: **`AI Agent & Workflow Automation Engineer (Python · FastAPI · LangGraph · RAG)`**.
   - Trong mục *Work Experience* ở công ty Game Publishing hiện tại: bên cạnh quản lý vận hành & account, hãy lượng hóa chính những quy trình AI thực tế bạn đã triển khai và áp dụng từ `Personal Workforce` vào công việc (ví dụ: *"Xây dựng pipeline chuẩn hóa & tra cứu quy chuẩn Bản địa hóa/SOP bằng Python + RAG, giảm X% thời gian rà soát tài liệu..."*). Nhà tuyển dụng sẽ thấy bạn là **người đã ứng dụng AI tạo ra giá trị thật trong doanh nghiệp**, không phải tờ giấy trắng!
2. **Chiến thuật "Direct-to-Builder" thay vì chỉ bấm Apply trên cổng HR**:
   - Lọc danh sách 30–40 công ty mục tiêu tại TP.HCM (Startup AI, AI Solution Agencies, Tech/Game/Media Studios đang tuyển AI Automation/GenAI, SME chuyển đổi số).
   - Gửi kèm **Link Video Demo 3 phút + Link Live API + Báo cáo Evaluation 1 trang** trực tiếp qua tin nhắn LinkedIn tới **CTO / AI Tech Lead / Engineering Manager** của công ty đó. Một Tech Lead thấy ứng viên Junior có sẵn `LangGraph + FastMCP + ExecutionHarness + Evaluation Report + pytest` chạy thật sẽ gọi phỏng vấn ngay bất kể bằng đại học ngành gì!

---

## SECTION J – 2027–2029 CAREER DEVELOPMENT (BẢN ĐỒ PHÁT TRIỂN DÀI HẠN SAU 6 THÁNG)

> **Lưu ý quan trọng**: Phần này là **la bàn định hướng nghề nghiệp 3 năm sau khi bạn hoàn tất 6 tháng nền tảng** — tuyệt đối KHÔNG lấy các công nghệ của năm 2028–2029 nhồi ngược về làm nhiễu 24 tuần hiện tại!

### J.1. Giai đoạn 1: Năm 2027 — `Junior AI Engineer / AI Agent Developer` (Đứng vững trong môi trường Production thật)
- **Yêu cầu thực tế của vị trí**: Tham gia team kỹ thuật xây dựng tính năng LLM/RAG/Agent cho sản phẩm hoặc khách hàng doanh nghiệp; viết code sạch theo chuẩn code review của team, sửa bug dữ liệu bẩn, viết test và tối ưu prompt/tool theo ticket được giao.
- **Trọng tâm tích lũy trong công việc hàng ngày**:
  1. Làm quen codebase nhiều người cùng sửa (Git PR workflow, CI/CD, staging vs production).
  2. Xử lý dữ liệu thực tế phức tạp (PDF bảng biểu lộn xộn, OCR, dữ liệu đa phương thức ảnh/media).
  3. **Nâng cấp Tiếng Anh giao tiếp kỹ thuật** (dành 30 phút/ngày sau khi đã có việc làm ổn định) để mở cánh cửa vào các công ty Product nước ngoài / FDI tại TP.HCM ở năm tiếp theo.

### J.2. Giai đoạn 2: Năm 2028 — `Production AI / Mid-level Agent Engineer` (Làm chủ Độ tin cậy, Quy mô & Chi phí)
- **Yêu cầu thực tế của vị trí**: Tự chịu trách nhiệm thiết kế và vận hành trọn vẹn một phân hệ AI phục vụ hàng ngàn người dùng thật mỗi ngày mà không sập, không đội chi phí API và phát hiện sớm khi chất lượng AI suy giảm (drift).
- **Năng lực kỹ thuật mở rộng ở chặng này** *(lúc này mới học sâu)*:
  1. **Async Queue & Background Workers thực thụ**: `Redis` + `Celery` / `Taskiq` / `Temporal` cho các workflow Agent chạy dài hàng chục phút, chịu lỗi mạng tự khôi phục bền bỉ.
  2. **Advanced RAG & Search**: Hybrid Search (`BM25` + Dense Vector), Cross-encoder Reranking, Semantic Caching giảm 40–60% hóa đơn LLM và định tuyến đa model (`Model Routing`: việc dễ đẩy về model rẻ/nhỏ, việc khó mới gọi model lớn).
  3. **Continuous Online Evaluation & Observability**: Tự động lấy mẫu log thực tế trên Production đưa về làm giàu `Golden Dataset`, cảnh báo tức thì khi tỷ lệ lỗi tool vượt ngưỡng 2%.

### J.3. Giai đoạn 3: Năm 2029 — `Advanced AI Systems Engineer / Agentic Platform Architect` (Kiến trúc Hệ thống Quy mô Doanh nghiệp)
- **Dự báo xu hướng ngành vs. Yêu cầu cốt lõi bền vững**: Dù đến năm 2029 các model LLM sẽ thông minh hơn gấp nhiều lần và tên gọi các Agent Framework có thể thay đổi, doanh nghiệp càng giao nhiều quyền tự chủ cho AI thì **nhu cầu về Kiến trúc Hệ thống Phân tán, Bảo mật, Quản trị (Governance) và Lớp Kiểm Soát Thực Thi (`Enterprise Harness`) càng trở nên sống còn**.
- **Năng lực định vị ở cấp độ này**:
  1. **Distributed Multi-Agent Infrastructure & Sandboxed Execution**: Thiết kế hạ tầng chạy hàng trăm phiên Agent cô lập an toàn (container/microVM sandboxes như E2B/Firecracker, Kubernetes, event-driven streaming).
  2. **Enterprise Agent Governance, Security & Compliance**: Kiểm soát phân quyền dữ liệu đa tầng (Document-level ACL trong RAG), chống thất thoát dữ liệu nhạy cảm (DLP), audit trail đạt chuẩn doanh nghiệp lớn.
  3. **Technical Leadership & ROI Architecture**: Đứng ở giao điểm giữa Kinh doanh và Kỹ thuật sâu — quyết định kiến trúc toàn cục cho hệ thống tự động hóa đa phòng ban, dẫn dắt đội ngũ kỹ sư Junior và chịu trách nhiệm trực tiếp về hiệu quả kinh tế (ROI) của toàn bộ nền tảng AI.
