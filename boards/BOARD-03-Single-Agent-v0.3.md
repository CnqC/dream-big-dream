# SECTION C (PHẦN 2) — ĐẶC TẢ CHI TIẾT BOARD 03: AI AGENT ENGINEERING (`v0.3`)

> **Tài liệu thuộc hệ thống:** [00-MASTER-ROADMAP.md](../00-MASTER-ROADMAP.md) · **Chặng giữa mang tính bước ngoặt của lộ trình 24 tuần**
> **Kỷ luật bắt buộc xuyên suốt Board 03:** **TỰ GÕ TAY 100% (Tắt toàn bộ AI Autocomplete / Copilot / Agent sinh code hộ)**. Đây là Board cuối cùng áp dụng kỷ luật khóa AI sinh code trước khi bạn được phép mở khóa AI Coding có kiểm soát ở Board 04. Nếu bạn để AI viết hộ vòng lặp Agent ngay lúc này, bạn sẽ mãi mãi coi Agent là "hộp đen phép thuật" và lập tức gãy khi phỏng vấn sâu hoặc khi hệ thống lặp vô tận trên Production.
> **Ràng buộc phần cứng (`RAM <= 8GB`):** Toàn bộ tiến trình thực thi cục bộ (VS Code + Python `uv` + Uvicorn + LangGraph) giữ mức tiêu thụ **`< 250MB RAM`** nhờ đẩy toàn bộ tầng lưu trữ trạng thái (`PostgresSaver`), dữ liệu nghiệp vụ và Vector RAG lên **Neon Serverless PostgreSQL (Free Tier)** — tuyệt đối không chạy Docker Compose nhiều container dưới máy cá nhân.

---

## 1. Board Name

**BOARD 03 – AI Agent Engineering: Từ Pure Python Agent Loop Đến Stateful Agent Với LangGraph & Human-in-the-Loop**

---

## 2. Version

**`Personal Workforce v0.3` — *Personal Work Agent (Single Stateful Autonomous & Human-Gated Agent)***

- **Bước tiến hóa sản phẩm**:
  - Ở **`v0.1` (Board 01)**: Hệ thống là một *CRUD REST API thụ động* (`FastAPI` + `PostgreSQL`) — người dùng tự gọi từng endpoint để tạo/sửa task.
  - Ở **`v0.2` (Board 02)**: Hệ thống là một *Stateless/Single-Turn LLM & RAG Assistant* — người dùng hỏi 1 câu, LLM tra cứu `pgvector` trả lời có trích dẫn hoặc gọi 1 tool đơn lẻ rồi kết thúc ngay trong 1 lượt request.
  - Lên **`v0.3` (Board 03)**: Hệ thống tiến hóa thành **`Personal Work Agent`** — nhận một yêu cầu công việc phức tạp nhiều bước (ví dụ: *"Rà soát các SOP bản địa hóa hiện có về quy định đặt tên vật phẩm, đối chiếu với danh sách các task đang mở của dự án A, lập kế hoạch xử lý các task sai chuẩn và chuẩn bị lệnh cập nhật hàng loạt"*), tự phân rã kế hoạch, thực thi chuỗi `Tools` qua nhiều vòng lặp, tự sửa lỗi khi gọi sai tham số, lưu vết trạng thái bền vững (`Checkpointing`) xuống PostgreSQL, **đóng băng tiến trình (`interrupt`) chờ con người phê duyệt** trước khi ghi đè dữ liệu, và tiếp tục hoàn tất công việc ngay cả khi server vừa khởi động lại.

---

## 3. Duration

**5 Tuần (Tuần 09 → Tuần 13 trong lộ trình 24 tuần)** — phân bổ theo 2 chặng sư phạm rõ rệt và 3 chế độ co giãn thời lượng:

### 3.1. Phân bổ Lộ trình 5 Tuần (Tuần 9 – Tuần 13)

| Tuần | Chặng sư phạm | Trọng tâm kỹ thuật | Task Cards tương ứng | Cột mốc kiểm chứng cuối tuần |
|---|---|---|---|---|
| **Tuần 09** | **Chặng 1: Giải phẫu hộp đen bằng Pure Python** | Phân định rạch ròi **Deterministic Workflow vs. Autonomous Agent**; thiết kế FSM & tự code lõi `Pure Python Agent Loop` nối PostgreSQL. | `B3-T01`, nửa đầu `B3-T02` | Chạy được 1 Workflow tĩnh và 1 vòng lặp Agent Python thuần gọi 2–3 tools liên tiếp không dùng bất kỳ Agent Framework nào. |
| **Tuần 10** | **Chặng 1: Hoàn thiện Pure Python Agent** | Hoàn chỉnh Error Feedback, Idempotency, Budget/Step Guardrails, **Planning (Task Decomposition)** và **Bounded Self-Reflection** bằng Python thuần. | Nửa sau `B3-T02`, `B3-T03` | Agent Python thuần tự lập kế hoạch 4 bước, tự phục hồi khi 1 tool ném lỗi validation, lưu từng `agent_step` vào Neon Postgres. |
| **Tuần 11** | **Chặng 2: Chuyển giao kiến trúc sang LangGraph `v1.2+`** | Ánh xạ 1-1 từ Pure Python sang **`LangGraph` `StateGraph`**: Typed State, Reducers (`Annotated`), Nodes, Conditional Edges/Routing & tích hợp **`PostgresSaver`**. | `B3-T04`, nửa đầu `B3-T05` | Đồ thị `StateGraph` thay thế vòng `while` thủ công, xuất được sơ đồ Mermaid, lưu/đọc checkpoint thật trên Neon Postgres. |
| **Tuần 12** | **Chặng 2: Memory đa tầng & Kiểm soát Context** | Hoàn tất **Context Window Trimming/Summarization**, **Long-term Cross-thread Memory** và **Evaluator-Optimizer Reflection Node** có trần lặp. | Nửa sau `B3-T05`, `B3-T06` | Agent chạy chuỗi 8 bước mà token prompt không phình tuyến tính; nhớ được quy ước workspace giữa 2 `thread_id` khác nhau. |
| **Tuần 13** | **Chặng 2: Human-in-the-Loop & Nghiệm thu `v0.3`** | Triển khai **`interrupt()` / `Command(resume=...)` Approval Gate** cho Sensitive Tools; đóng gói FastAPI endpoints `v0.3`, bộ `pytest` tất định & viết ADR đối chiếu. | `B3-T07`, `B3-T08` | **Đạt Gate M3**: Tắt server Uvicorn ngay lúc Agent đang chờ duyệt, bật lại server, gọi API Approve và Agent chạy tiếp tới đích chuẩn xác 100%. |

### 3.2. Cơ chế Co Giãn Thời Lượng Theo Lịch Đi Làm `09:30 – 18:00`

| Chế độ học trong tuần | Quỹ giờ / tuần | Cách phân bổ thực tế theo nhịp sinh hoạt của bạn | Quy tắc cắt/giữ phạm vi ở Board 03 |
|---|---|---|---|
| **Mức Khẩn Cấp** *(Tuần công ty game ra mắt sự kiện / trực vận hành căng)* | **`8 – 10 giờ`** *(Tổng 5 tuần: ~45h)* | • **Ban ngày (09:30–18:00)**: 3 buổi × 35p đọc Guided Pointer (~1.75h)<br>• **Tối (21:15–22:45)**: 3 tối × 1.5h gõ tay (~4.5h)<br>• **Cuối tuần**: 1 buổi chiều 3.5h (~3.5h) | **Chỉ làm các Task `P0`** (`B3-T01`, `B3-T02`, `B3-T04`, `B3-T05`, `B3-T07`, phần lõi `B3-T08`). Tạm giản lược Long-term cross-thread memory (`B3-T06` `P1`) thành bảng cấu hình tĩnh và hoãn SSE Streaming (`P2`). |
| **Mức Cơ Sở Chuẩn** *(Nhịp an toàn bền vững)* | **`10 – 12 giờ`** *(Tổng 5 tuần: ~55–60h)* | • **Ban ngày (09:30–18:00)**: 4 buổi × 40p đọc & vẽ State (~2.5h)<br>• **Tối (21:15–22:45)**: 3–4 tối × 1.5h (~5.5h)<br>• **Cuối tuần**: Thứ 7 + CN mỗi ngày 2h (~4h) | Hoàn thành **`100% P0` + `70% P1`** (`B3-T03` Planning & `B3-T06` Reflection cơ bản). Đủ trọn vẹn năng lực xây `Personal Workforce v0.3` vượt chuẩn phỏng vấn Junior. |
| **Mức Tối Ưu Khuyến Nghị** *(Nhịp chuẩn hiện tại của bạn)* | **`15 – 18 giờ`** *(Tổng 5 tuần: ~75–85h)* | • **Ban ngày (09:30–18:00)**: 5 buổi × 45p đọc sâu + thiết kế schema (~3.75h)<br>• **Tối (21:15–23:00)**: 4 tối × 1.75h Deep Work (~7h)<br>• **Cuối tuần**: Thứ 7 (3h) + Chủ Nhật (3h) (~6h) | Hoàn thành **`100% P0` + `100% P1` + toàn bộ bài tập `Twist` & `P2`** (SSE Streaming tiến độ từng node, bộ ADR đối chiếu sâu Pure Python vs LangGraph cực ấn tượng khi đưa vào Portfolio). |

---

## 4. Objective

### 4.1. Mục tiêu Cốt lõi của Board 03
Chuyển hóa bạn từ một lập trình viên biết gọi LLM API đơn lẻ (ở Board 02) thành một **AI Agent Engineer nắm vững bản chất điều khiển trạng thái**: biết chính xác **khi nào KHÔNG nên dùng Agent**, có khả năng **tự chế tác một vòng lặp Agent hoàn chỉnh từ con số 0 bằng Python thuần**, và làm chủ **`LangGraph` (`v1.2+`)** để xây dựng hệ thống `Single Agent` có lập kế hoạch, trí nhớ bền vững trên PostgreSQL, tự phản biện có điểm dừng và cơ chế **Human-in-the-loop Approval Gate** an toàn cho môi trường doanh nghiệp.

### 4.2. Ba Quyết Định Sư Phạm & Kiến Trúc Sống Còn (Tại sao phải học theo đúng thứ tự này?)

#### (1) Tại sao phải học phân biệt `Deterministic Workflow` vs. `Autonomous Agent` ngay ngày đầu tiên?
90% người mới học AI mắc hội chứng *"Cầm búa Agent đập mọi cây đinh"* — bài toán chỉ cần đọc file, trích xuất JSON theo mẫu cố định rồi lưu vào DB (3 bước tuyến tính 100% biết trước) cũng nhét vào một vòng lặp Agent tự chủ. Hậu quả là độ trễ tăng gấp 4 lần, chi phí token tăng gấp 5 lần và xác suất Agent tự ý rẽ nhánh sai quy trình lên tới 15–20%.
Trong thực tế doanh nghiệp (và trong bài viết kinh điển *"Building Effective Agents"* của Anthropic), kỹ sư giỏi luôn ưu tiên **Deterministic Workflow** (Prompt Chaining, Routing, Parallelization) khi luồng bước đã xác định rõ, và **chỉ nâng cấp lên Autonomous Agent** khi số bước, thứ tự gọi công cụ hoặc chiến lược tìm kiếm phụ thuộc động vào kết quả trung gian chưa biết trước.

#### (2) Tại sao bắt buộc tự viết `Pure Python Agent Loop` (Tuần 9–10) trước khi chạm vào `LangGraph` (Tuần 11–13)?
Bạn có một lợi thế cực lớn từ nền tảng **Unity / C#**: bạn đã hiểu **`Game Loop` (`Update()`)** và **`Finite State Machine (FSM)`** của nhân vật game (ví dụ: `Idle → Patrol → Chase → Attack → Cooldown → Dead`).
Về bản chất vật lý bên dưới nắp máy, **một AI Agent KHÔNG HỀ có linh hồn hay phép thuật nào cả** — nó chính xác là một vòng lặp `while` kết hợp State Machine:

```mermaid
flowchart TD
    U["🎮 Tư duy Unity C# bạn đã có:<br/>Game Loop & Character FSM"] -. "Bắc cầu nhận thức 1:1" .-> P["🐍 Pure Python Agent Loop (Tuần 9-10)<br/>while step < max_steps:"]
    P -. "Hiểu rõ nỗi đau boilerplate<br/>rồi mới nâng cấp lên" .-> L["🕸️ LangGraph v1.2+ StateGraph (Tuần 11-13)<br/>Nodes + Conditional Edges + PostgresSaver + interrupt()"]
```

| Khái niệm trong Unity C# (Bạn đã quen) | Bản chất tương đương trong `Pure Python Agent Loop` | Cấu trúc ánh xạ lên `LangGraph v1.2+` |
|---|---|---|
| `CharacterState` struct/class (HP, Stamina, Target, CurrentPhase) | `AgentRunState` (Pydantic/Dict: `goal`, `plan`, `messages`, `step_count`, `budget_usd`, `status`) | `TypedDict` / Pydantic `State` schema kèm hàm gộp `Annotated[..., reducer]` |
| Mỗi frame gọi `Update()` kiểm tra điều kiện môi trường | Mỗi bước lặp `step` đọc `AgentRunState` hiện tại (`Observe`) và gọi LLM quyết định bước kế (`Think`) | Một **Super-step** thực thi các **Nodes** đang kích hoạt trong `StateGraph` |
| `switch (state)` chuyển nhánh `Patrol → Attack` | Câu lệnh `if action.type == "tool_call": ... elif action.type == "final": ...` | **`Conditional Edges`** (`add_conditional_edges`) hoặc trả về đối tượng **`Command(goto=...)`** |
| Gọi hàm `Weapon.Fire()` / xử lý va chạm vật lý | `ToolDispatcher.execute(tool_name, args)` + bắt lỗi trả về `ToolMessage` | **`ToolNode`** hoặc custom execution node bọc validation & error handler |
| `SaveGame()` ghi file JSON/SQLite khi qua màn | `repo.save_step_checkpoint(run_id, step, state_json)` xuống PostgreSQL | **`PostgresSaver`** tự động snapshot toàn bộ State sau mỗi super-step theo `thread_id` |
| `Time.timeScale = 0` (Pause game mở bảng hỏi người chơi *"Bạn có chắc muốn xóa vật phẩm?"*) | Ghi `status = "WAITING_APPROVAL"` vào DB rồi `return` thoát hàm Python; khi user gọi API duyệt thì load DB chạy tiếp vòng `while` | Lệnh **`interrupt(payload)`** đóng băng Graph ngay giữa Node và **`Command(resume=decision)`** để đánh thức! |

Nếu nhảy thẳng vào `LangGraph` ngay Tuần 9, bạn sẽ bị ngợp bởi các khái niệm `Annotated`, `add_messages`, `RunnableConfig`, `PostgresSaver`, `Command` mà không hiểu **tại sao nó phải tồn tại**. Ngược lại, sau khi bạn tự tay gõ 250 dòng Python thuần để lưu state vào Postgres và tự làm cơ chế tạm dừng chờ người duyệt ở Tuần 9–10, bạn sẽ thốt lên ở Tuần 11: *"À! Thì ra `PostgresSaver` và `interrupt()` của LangGraph chính là bản đóng gói chuẩn công nghiệp cho đống code quản lý state vất vả mình vừa tự viết!"*

#### (3) Tại sao chọn duy nhất `LangGraph` (`v1.2+`) làm Framework học sâu ở Board 03–05?
- ** Minh bạch cấp độ đồ thị trạng thái (Low-level Controllability)**: Không giống các framework cấp cao giấu prompt và giấu vòng lặp (khi lỗi rất khó gỡ), `LangGraph` buộc kỹ sư định nghĩa tường minh từng `State`, từng `Node` (chỉ là hàm Python thuần nhận State trả về bản cập nhật State) và từng `Edge`.
- **Hỗ trợ Production Persistence & HITL hạng nhất**: Cơ chế `PostgresSaver` và `interrupt()` của LangGraph giải quyết trọn vẹn bài toán khó nhất của Agent thực tế: *tạm dừng dài hạn không tốn RAM chờ con người duyệt và phục hồi sau sự cố sập server*.
- **Độ phủ số 1 trên thị trường tuyển dụng**: Đa số các JD tuyển AI Agent Engineer / Generative AI Engineer tại TP.HCM và quốc tế năm 2026 đều nêu đích danh `LangGraph` là yêu cầu bắt buộc hoặc ưu tiên hàng đầu, đồng thời là nền tảng tự nhiên nhất để nâng cấp lên **Multi-Agent Supervisor** ở Board 04.

### 4.3. Ranh Giới 6 Thuật Ngữ Kỹ Thuật Trong Bối Cảnh Board 03 (`Cấm Dùng Lẫn Lộn`)

Để chuẩn bị tư duy kiến trúc sắc bén khi phỏng vấn và sẵn sàng cho Board 04, bạn phải định vị chính xác từng phần code mình viết ở `Personal Workforce v0.3` thuộc thực thể nào trong 6 thực thể chuẩn:

| Thực thể | Hiện diện cụ thể ở đâu trong `Personal Workforce v0.3`? | Ranh giới rạch ròi (Cái gì nó KHÔNG làm ở v0.3?) |
|---|---|---|
| **1. `Tool`** | Các hàm Python thuần có Pydantic input/output rõ ràng trong `app/tools/`: `search_sop_knowledge`, `list_tasks`, `create_task`, `bulk_update_task_status`, `delete_task`. | `Tool` hoàn toàn "mù" về mục tiêu lớn của người dùng; nó không tự gọi LLM để suy nghĩ xem có nên xóa task hay không — nó chỉ thực thi đúng lệnh khi được gọi. |
| **2. `Agent`** | Thực thể `PersonalWorkAgent`: sử dụng LLM đọc mục tiêu + trạng thái hiện tại, tự lập kế hoạch (`plan`), tự chọn `Tool` phù hợp ở mỗi bước, đọc kết quả/lỗi trả về và tự quyết định khi nào đã đủ dữ liệu để kết luận. | Không phải bản thân hàm `create_task` (`Tool`), và cũng không phải hàm `triage_document_pipeline()` chạy cố định Bước 1 → Bước 2 → Bước 3 không rẽ nhánh tự chủ (đó là *Deterministic Workflow*). |
| **3. `Framework`** | Thư viện **`LangGraph` (`langgraph >= 1.2`)** (cùng `FastAPI` ở tầng HTTP và `Pydantic v2` ở tầng schema). | Ở Tuần 9–10 bạn xây dựng `Agent` với **0% Agent Framework** (chứng minh `Agent` có thể tồn tại độc lập không cần `Framework`). Ở Tuần 11–13, bạn dùng `LangGraph` làm `Framework` để tránh phải tự duy trì code tuần tự hóa đồ thị phức tạp. |
| **4. `Orchestrator`** | Ở quy mô `v0.3` (Single Agent kết hợp Hybrid Workflow), vai trò điều phối luồng cấp đồ thị do **cấu trúc `StateGraph` + `Conditional Router`** đảm nhiệm (quyết định phân luồng request vào *Fast Workflow* hay *Autonomous Agent Loop*, điều hướng từ `planner` → `executor` → `approval_gate` → `reviewer`). | Lên **Board 04 (`v0.4`)**, `Orchestrator` sẽ mở rộng thành **`Supervisor Multi-Agent Orchestrator`** điều phối nhiều Agent chuyên biệt (`Research`, `Analyst`, `Planner`, `Executor`, `Reviewer`) bàn giao trạng thái cho nhau. |
| **5. `Harness`** | Ở `v0.3`, bạn mới chỉ cài đặt **3 chốt chặn mầm mống đầu tiên của Harness** gắn sát vòng lặp: `max_steps` / `max_budget_usd` (chống cháy túi), `Tool Error Boundary` (chống sập tiến trình) và `Human Approval Gate` (`interrupt()`). | Bạn **chưa** có một lớp `ExecutionHarness` tách rời hoàn chỉnh (gồm RBAC Tool Permissions theo role, Filesystem Path Sandboxing, Pre/Post Lifecycle Hooks và Immutable Audit Trail độc lập) — toàn bộ kiến trúc `Harness Engineering` chuyên sâu đó sẽ được xây dựng bài bản ở **Board 04**! |
| **6. `Runtime Environment`** | Tiến trình Python `3.12+` quản lý bởi `uv`, chạy dưới `Uvicorn` trực tiếp trên máy Windows `RAM <= 8GB` của bạn (`< 250MB RAM`), giao tiếp qua mạng HTTPS/TLS tới Neon Serverless PostgreSQL và OpenAI API. | Không phải logic đồ thị của LangGraph hay prompt hệ thống. Khi lên Board 05, `Runtime Environment` này sẽ được đóng gói vào Linux Docker Container non-root chạy trên Cloud PaaS. |

---

## 5. Expected Competencies

Đối chiếu theo thang đo 5 cấp độ (`Level 0: Chưa biết` → `Level 1: Hiểu khái niệm` → `Level 2: Làm theo hướng dẫn` → `Level 3: Tự triển khai độc lập` → `Level 4: Tự thiết kế, đánh giá trade-off & tối ưu`) từ `PART 11`:

| Nhóm Năng lực | Đầu vào (Cuối Board 02) | Mục tiêu Đầu ra (Cuối Board 03) | Biểu hiện Năng lực Thực tế & Bằng chứng Kiểm chứng (`Evidence`) |
|---|---|---|---|
| **1. Phân tích Workflow vs. Agent Architecture** | Level 1 | **Level 3 → 4** | Nhìn vào bất kỳ yêu cầu nghiệp vụ nào của công ty, phân tích được bằng ma trận 4 tiêu chí (độ bất định đường đi, chi phí độ trễ, biên độ rủi ro sai số, nhu cầu khám phá động) để chọn đúng *Single LLM Call*, *Deterministic Workflow*, hay *Autonomous Agent*. Có tài liệu ADR và code minh chứng cả 2 luồng. |
| **2. Core Agent Loop & Tool Execution Mechanics** | Level 1.5 *(mới gọi 1 tool đơn lẻ)* | **Level 3 (Vững)** | Tự gõ tay từ trang trắng được vòng lặp `Observe → Think → Act → Error Feedback → Checkpoint → Stop` bằng Python thuần không cần nhìn tài liệu mẫu; xử lý triệt để lỗi JSON/Validation từ LLM, timeout và tính **Idempotency** khi tool chạy lại. |
| **3. Stateful Graph Engineering với `LangGraph v1.2+`** | Level 0 | **Level 3** | Tự thiết kế Typed State với reducers chuẩn, xây dựng `StateGraph` đa node (`Router`, `Planner`, `Executor`, `ApprovalGate`, `Reviewer`), dùng thành thạo `add_conditional_edges` và `Command`, đọc hiểu state snapshot ở bất kỳ super-step nào. |
| **4. Agent Planning, Task Decomposition & Bounded Reflection** | Level 0.5 | **Level 3** | Thiết kế được schema kế hoạch có cấu trúc (`PlanStep` với `status`, `depends_on`, `result_summary`), cơ chế cập nhật kế hoạch động (re-plan khi gặp chướng ngại) và node tự kiểm định chất lượng (`Evaluator-Optimizer`) có chốt chặn cứng chống lặp vô tận. |
| **5. Memory Architecture & Context Window Engineering** | Level 1.5 *(mới làm RAG tĩnh)* | **Level 3** | Triển khai `PostgresSaver` trên Neon Serverless Postgres cho Short-term thread persistence; phân biệt và cài đặt được Long-term cross-thread memory; áp dụng kỹ thuật cắt tỉa/tóm tắt lịch sử (`Context Budgeting`) giữ nguyên độ chính xác qua chuỗi > 8 bước gọi tool. |
| **6. Human-in-the-Loop (HITL) & Durable Execution** | Level 0 | **Level 3** | Thiết kế cổng phê duyệt bằng `interrupt()` và `Command(resume=...)` tách biệt hoàn toàn vòng đời HTTP request khỏi thời gian chờ con người (chờ 5 phút hay 3 ngày tốn `0MB RAM`), cho phép người dùng `Approve`, `Edit Args` hoặc `Reject` an toàn. |
| **7. Testing Hệ thống Bất định (Agent Unit/Integration Testing)** | Level 2 *(test CRUD & single LLM mock)* | **Level 3** | Viết được `pytest` với `FakeScriptedLLM` (giả lập chuỗi quyết định nhiều bước của LLM) để kiểm thử tất định 100% mọi nhánh rẽ của Agent (nhánh thành công, nhánh tool lỗi 2 lần rồi tự sửa, nhánh chạm `max_steps`, nhánh `interrupt` → restart → `resume`) trong `< 5 giây` không tốn `$0.01` tiền API. |

---

## 6. Learning Tasks

Theo nguyên tắc `PART 3.2` (*Learn → Understand → Implement → Test → Evaluate → Document*) và `PART 5.3` (*Không tạo Task chỉ để đọc lý thuyết mà không có mục tiêu thực thi*), toàn bộ nội dung học thuật của Board 03 được tổ chức thành **6 Chủ điểm Nhận thức Cốt lõi**, mỗi chủ điểm gắn chặt trực tiếp vào các **Task Cards (`B3-T01` → `B3-T08`)** ở Mục 7 và tận dụng đúng **30–45 phút giờ trống ban ngày (09:30–18:00)** tại công ty để đọc dẫn đường + vẽ sơ đồ trước khi về nhà gõ code lúc **21:15**:

1. **Chủ điểm L1 — Tư duy Kiến trúc Hệ thống Tác nhân (`Workflow vs. Agent` & 5 Mẫu Thiết kế của Anthropic)** *(Gắn với `B3-T01`)*:
   - Nghiên cứu bản chất *Augmented LLM*, 5 mẫu *Workflows* (*Prompt Chaining, Routing, Parallelization, Orchestrator-Workers, Evaluator-Optimizer*) và điều kiện cần/đủ để dùng *Autonomous Agent*.
   - Học cách thiết kế **ACI (Agent-Computer Interface)**: viết docstring, tên tham số, kiểu enum và thông báo lỗi của `Tool` sao cho LLM ít hiểu nhầm nhất (tương tự thiết kế UX cho con người, nhưng khách hàng ở đây là LLM!).
2. **Chủ điểm L2 — Giải phẫu Vòng lặp Tác nhân & Quản lý Trạng thái Thủ công (`Under-the-Hood Agent Loop`)** *(Gắn với `B3-T02`)*:
   - Nghiên cứu vòng đời trao đổi message của OpenAI Tool Calling qua nhiều lượt liên tiếp (`system` → `user` → `assistant [tool_calls]` → `tool [tool_call_id]` → `assistant`...), cách xử lý **Parallel Tool Calls** (khi LLM yêu cầu gọi 3 tools cùng lúc trong 1 lượt!), cơ chế **Idempotency Key** và **Termination Guards** (`max_steps`, `max_cost_usd`, `loop_fingerprint_detector` phát hiện LLM gọi đi gọi lại cùng 1 hàm với cùng 1 tham số).
3. **Chủ điểm L3 — Lập Kế hoạch (`Planning / Task Decomposition`) & Tự Phản biện Có Giới hạn (`Bounded Reflection`)** *(Gắn với `B3-T03`, `B3-T06`)*:
   - So sánh mô hình **ReAct thuần túy** (nghĩ tới đâu làm tới đó — nhanh cho việc ngắn nhưng hay quên mục tiêu gốc ở bước thứ 5) với **Plan-and-Execute** (lập danh sách bước trước, thực thi từng bước và cập nhật tiến độ).
   - Hiểu tại sao **Self-Reflection không có tiêu chí định lượng** luôn thất bại, và cách thiết kế rubric kiểm định cụ thể (đủ dữ kiện, khớp citation RAG, đúng định dạng) kèm bộ đếm `reflection_count`.
4. **Chủ điểm L4 — Mô hình Đồ thị Trạng thái Tường minh (`LangGraph StateGraph`, Reducers & Routing)** *(Gắn với `B3-T04`)*:
   - Nắm vững mô hình thực thi lấy cảm hứng từ Pregel/ State Machine của `LangGraph v1.2+`: tại sao `Node` không sửa trực tiếp (mutate in-place) biến toàn cục mà trả về *partial state delta*, cách `Reducer` (`operator.add`, `add_messages`, custom dict merger) gộp trạng thái an toàn, và sự khác nhau giữa `Normal Edge`, `Conditional Edge` và đối tượng `Command(update=..., goto=...)`.
5. **Chủ điểm L5 — Kiến trúc Bộ nhớ Hai Tầng (`Thread Checkpointing` vs. `Cross-Thread Memory`) & Ngân sách Ngữ cảnh (`Context Engineering`)** *(Gắn với `B3-T05`, `B3-T06`)*:
   - Hiểu cơ chế `PostgresSaver` tuần tự hóa snapshot mỗi super-step theo `thread_id` & `checkpoint_id` (cho phép cả *Fault Recovery* lẫn *Time-Travel Debugging*).
   - Nắm kỹ thuật chống phình Context Window: tách **State nội bộ của ứng dụng** (lưu dữ liệu thô đầy đủ để UI/API đọc) khỏi **Prompt Context đưa vào LLM** (chỉ đưa mục tiêu gốc + kế hoạch hiện tại + tóm tắt các bước cũ + 2–3 lượt tool gần nhất).
6. **Chủ điểm L6 — Thực thi Bền vững Có Con Người Kiểm Soát (`Human-in-the-Loop Interrupts & Asynchronous Resume`)** *(Gắn với `B3-T07`, `B3-T08`)*:
   - Nắm cơ chế hoạt động bên dưới của `interrupt(payload)` trong LangGraph: khi gặp `interrupt()`, node thực thi lại từ đầu như thế nào khi được gọi `Command(resume=...)` (tại sao mọi code nằm *trước* lệnh `interrupt()` trong cùng 1 node phải là *pure/idempotent* hoặc phải tách riêng `approval_node` độc lập!).

---

## 7. Implementation Tasks (8 Task Cards Chuẩn 12 Trường — `B3-T01` → `B3-T08`)

> **Quy tắc thực thi 8 Task Cards dưới đây:**
> - **100% Gõ Tay**: Tuyệt đối không bật Copilot/Autocomplete, không copy-paste nguyên khối code từ ChatGPT/Claude dán vào dự án.
> - Mỗi khi kết thúc buổi tối (`23:00`), bắt buộc commit Git nhánh `board-03/<task-id>` và ghi 1 dòng *Resume Breadcrumb* cho tối hôm sau.
> - Không nhảy qua `B3-T04` (LangGraph) nếu `B3-T02` và `B3-T03` (Pure Python Loop) chưa pass toàn bộ `pytest` và câu hỏi *Reverse Grill*!

---

### TASK CARD `B3-T01`

- **Task ID**: `B3-T01`
- **Task Name**: Phân Định Ranh Giới `Deterministic Workflow` vs. `Autonomous Agent` & Thiết Kế FSM + Schema Lưu Vết Cho `v0.3`
- **Priority**: `P0` *(Bắt buộc — Nền móng tư duy kiến trúc của toàn bộ Board 03)*
- **Estimated Time**: **Tổng ~7.5 giờ** *(Tuần 09 — Phần 1)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `2.5 giờ` (3 phiên × 45–50 phút đọc dẫn đường bài của Anthropic + phân tích 6 tác vụ công việc thật + vẽ sơ đồ FSM trên giấy/Markdown).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `5.0 giờ` (2 buổi tối × 1.75h + 1.5h cuối tuần gõ code Deterministic Workflow, viết Alembic migration tạo bảng lưu vết Agent trên Neon Postgres và viết `pytest`).
- **Description**:
  Trước khi viết bất kỳ dòng code vòng lặp Agent nào, bạn phải xây dựng tư duy chọn đúng kiến trúc: phân loại các bài toán nghiệp vụ trong `Personal Workforce` thành 3 tầng (*Single LLM Call*, *Deterministic Workflow*, *Autonomous Agent*). Bạn sẽ tự tay cài đặt một **Deterministic Workflow 3 bước cố định** (`SOP Triage & Task Extraction Workflow`) để thấy sự gọn nhẹ, nhanh và rẻ của Workflow khi luồng đã rõ; đồng thời thiết kế **Finite State Machine (FSM)** và tạo bảng cơ sở dữ liệu `agent_runs` + `agent_steps` trên Neon PostgreSQL chuẩn bị cho `Pure Python Agent` ở `B3-T02`.
- **Learning Objective**:
  - Giải thích và áp dụng được 4 tiêu chí phân định `Workflow` vs. `Agent` (Tính xác định của đường đi, Yêu cầu độ trễ/chi phí, Độ phức tạp phụ thuộc dữ liệu trung gian, Mức chấp nhận rủi ro).
  - Nắm vững cách thiết kế bảng lưu vết trạng thái thực thi của Agent trong PostgreSQL (`JSONB` cho state/args, khóa ngoại, trạng thái vòng đời `RUNNING`, `WAITING_APPROVAL`, `COMPLETED`, `FAILED`, `STOPPED_MAX_STEPS`).
  - Thiết kế chuẩn **ACI (Agent-Computer Interface)** cho danh mục Tools kế thừa từ `v0.2` kèm phân loại mức độ rủi ro (`ToolRiskLevel.READ_ONLY` vs `ToolRiskLevel.MUTATING_SENSITIVE`).
- **Prerequisites**:
  - Đã hoàn thành nghiệm thu **Gate M2 (`Personal Workforce v0.2`)**: có sẵn FastAPI project, kết nối Neon PostgreSQL + `pgvector`, Alembic migrations, lớp `LLMClient` gọi Structured Output/Tool Calling và ít nhất 3 hàm nghiệp vụ cơ bản (tra cứu RAG, đọc/tạo Task).
- **Detailed Instructions**:
  1. **Bước 1 (Ca Đọc & Thiết Kế Ban Ngày (Laptop) — Đọc & Lập Ma trận Quyết định)**:
     - Đọc bài *"Building Effective Agents"* của Anthropic theo Guided Pointer ở Mục 9.
     - Tạo file `docs/adr/001-workflow-vs-agent-boundary.md`. Lấy 6 công việc thật trong nghề Game Publishing & Quản lý Account của bạn (ví dụ: *1. Chuẩn hóa biên bản họp thành JSON danh sách task; 2. Phân loại ticket lỗi của người chơi về đúng bộ phận; 3. Rà soát bản dịch sự kiện mới đối chiếu với 5 tài liệu SOP cũ và lịch sử task lỗi để tìm rủi ro; 4. Tự động xóa các account test hết hạn;...*) và chấm điểm từng việc vào bảng quyết định để chốt việc nào CẤM dùng Agent (chỉ dùng Workflow), việc nào CẦN dùng Agent, việc nào BẮT BUỘC có Human Approval.
  2. **Bước 2 (Ban ngày — Thiết kế FSM & Database Schema trên giấy/Markdown)**:
     - Vẽ sơ đồ trạng thái (Mermaid `stateDiagram-v2`) cho `AgentRunStatus`: `CREATED → RUNNING → WAITING_APPROVAL → RUNNING → COMPLETED` và các nhánh thoát an toàn (`FAILED`, `STOPPED_BUDGET_OR_STEPS`, `REJECTED_BY_HUMAN`).
     - Thiết kế 2 bảng SQL mới nối tiếp schema `v0.2`:
       - Bảng `agent_runs`: `id (UUID PK)`, `workspace_id`, `thread_id (VARCHAR INDEX)`, `user_goal (TEXT)`, `status (VARCHAR)`, `plan_json (JSONB)`, `current_step (INT)`, `max_steps (INT)`, `total_prompt_tokens (INT)`, `total_completion_tokens (INT)`, `estimated_cost_usd (NUMERIC(10,6))`, `pending_approval_payload (JSONB NULL)`, `final_output (TEXT NULL)`, `error_message (TEXT NULL)`, `created_at`, `updated_at`.
       - Bảng `agent_steps`: `id (UUID PK)`, `run_id (UUID FK -> agent_runs.id ON DELETE CASCADE)`, `step_number (INT)`, `phase (VARCHAR: THINK/ACT/OBSERVE/REFLECT)`, `thought (TEXT)`, `tool_name (VARCHAR NULL)`, `tool_args_json (JSONB NULL)`, `idempotency_key (VARCHAR NULL UNIQUE)`, `tool_output_summary (TEXT NULL)`, `is_error (BOOLEAN)`, `latency_ms (INT)`, `created_at`.
  3. **Bước 3 (Buổi tối — Gõ tay Migration & Tool Registry có gắn nhãn Rủi ro)**:
     - Viết SQLAlchemy 2.0 models và tạo Alembic migration nâng cấp Neon PostgreSQL (kiểm tra `alembic upgrade head` và `alembic downgrade -1` chạy sạch).
     - Tạo module `app/agents/tool_registry.py`: định nghĩa `ToolSpec` (Pydantic/dataclass) bọc quanh mỗi hàm tool gồm: `name`, `description` (viết chuẩn ACI: nêu rõ khi nào dùng, khi nào KHÔNG dùng, định dạng tham số), `args_schema: type[BaseModel]`, `risk_level: Literal["READ_ONLY", "SENSITIVE"]`, `timeout_seconds: float`, và `handler: Callable`. Đăng ký tối thiểu 5 tools:
       - `READ_ONLY`: `search_sop_chunks`, `list_workspace_tasks`, `get_task_detail`
       - `SENSITIVE`: `create_or_update_task`, `bulk_change_task_status` (hoặc `delete_task`).
  4. **Bước 4 (Buổi tối — Gõ tay 1 Deterministic Workflow chuẩn để làm mốc đối chiếu)**:
     - Tạo `app/workflows/sop_intake_workflow.py`: cài đặt luồng cố định 3 bước (Prompt Chaining + Routing): *(1) Trích xuất metadata & phân loại tài liệu/yêu cầu bằng Structured Output → (2) Nếu là yêu cầu cập nhật SOP thì truy vấn `pgvector` tìm top-3 đoạn liên quan → (3) Tổng hợp phiếu đề xuất task chuẩn Pydantic*. Đo tổng latency và số token tiêu thụ.
- **Recommended Resources**:
  - Anthropic Engineering — *Building Effective Agents* (Đọc mục *When (and when not) to use agents* & *Workflows* — 35 phút).
  - OpenAI Docs — *Function Calling* (Đọc mục *Best practices for defining functions* — 25 phút).
- **Practical Exercise**:
  - Chạy `sop_intake_workflow.py` trên 3 văn bản yêu cầu vận hành thật của bạn (đã ẩn thông tin nhạy cảm công ty) và ghi lại thời gian chạy, chi phí USD, số lần gọi LLM vào `docs/adr/001-workflow-vs-agent-boundary.md`.
  - **🔥 Twist Challenge (15 phút — Chống học vẹt)**: Giả sử đầu vào của `sop_intake_workflow` là một tin nhắn rác hoặc câu chào xã giao *"Chào buổi sáng em nhé!"*. Hãy tự tay sửa bước Routing đầu tiên sao cho hệ thống thoát sớm ở bước 1 (`early_exit`) mà **không** tốn tiền gọi Embedding/`pgvector` ở bước 2 và bước 3, kèm 1 `pytest` chứng minh hàm tìm kiếm vector có `call_count == 0`!
  - **🎯 Câu hỏi Reverse Grill (Tự trả lời trước khi qua `B3-T02`)**: *"Tại sao cột `idempotency_key` trong bảng `agent_steps` lại được đặt `UNIQUE`? Điều gì xảy ra nếu mạng chập chờn khiến tiến trình retry đúng bước tạo Task mà không có cột này?"*
- **Expected Output**:
  - Tài liệu `docs/adr/001-workflow-vs-agent-boundary.md` có sơ đồ FSM Mermaid + bảng phân loại 6 bài toán thật.
  - File migration Alembic tạo thành công bảng `agent_runs` và `agent_steps` trên Neon PostgreSQL.
  - Module `app/agents/tool_registry.py` và `app/workflows/sop_intake_workflow.py` + `tests/test_workflow_and_registry.py`.
- **Acceptance Criteria**:
  - [ ] Giải thích trôi chảy bằng lời (không đọc giấy) 3 trường hợp thực tế mà dùng Deterministic Workflow tốt hơn gấp nhiều lần dùng Autonomous Agent.
  - [ ] `ToolRegistry` tự sinh được mảng JSON Schema chuẩn OpenAI `tools=[...]` từ Pydantic v2 `args_schema` và từ chối thực thi nếu truyền sai kiểu dữ liệu.
  - [ ] Bảng `agent_runs` và `agent_steps` đã tồn tại trên Neon Postgres; RAM máy tính khi chạy test `< 150MB`.
  - [ ] Toàn bộ `pytest` của `B3-T01` (bao gồm bài Twist `early_exit`) đạt `PASSED`.

---

### TASK CARD `B3-T02`

- **Task ID**: `B3-T02`
- **Task Name**: Tự Chế Tác `Pure Python Single Agent Loop` Kết Nối PostgreSQL (0% Agent Framework)
- **Priority**: `P0` *(Bắt buộc — Trái tim sư phạm giúp hiểu tận gốc cơ chế vận hành của mọi Agent)*
- **Estimated Time**: **Tổng ~12.0 giờ** *(Tuần 09 Phần 2 & Nửa đầu Tuần 10)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `3.0 giờ` (4 phiên × 45p đọc sâu vòng đời `tool_calls` đa lượt của OpenAI, vẽ sequence diagram cho vòng lặp `while` và thiết kế cơ chế bắt lỗi phản hồi cho LLM).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `9.0 giờ` (3 buổi tối × 1.75h + 3.75h cuối tuần tự gõ tay `PurePythonAgentRunner`, repository lưu step xuống Neon Postgres và bộ unit test mock LLM).
- **Description**:
  Không cài LangChain, không cài LangGraph, không dùng bất kỳ thư viện Agent nào! Chỉ với Python `3.12+`, `pydantic`, `psycopg`/`SQLAlchemy` và SDK `openai` mỏng bạn đã viết ở Board 02, bạn sẽ tự tay chế tạo một **Single Agent Engine hoàn chỉnh** chạy vòng lặp `while state.current_step < state.max_steps:`. Bạn sẽ trực tiếp xử lý từng gói tin `assistant` chứa `tool_calls`, khớp từng `tool_call_id`, bắt mọi ngoại lệ từ Tool biến thành thông điệp gợi ý sửa lỗi cho LLM, phát hiện vòng lặp kẹt (stuck loop detection), tính nhẩm chi phí USD theo từng bước và ghi checkpoint xuống bảng `agent_runs` / `agent_steps` trên Neon PostgreSQL.
- **Learning Objective**:
  - Hiểu tường tận 100% cấu trúc mảng `messages` khi chạy multi-step tool calling (tại sao thiếu 1 `tool_call_id` trả lời cho `assistant.tool_calls` là OpenAI API báo lỗi `400 Bad Request` ngay lập tức!).
  - Cài đặt thành công chu trình 6 pha chuẩn mực: **`Observe → Think → Tool Execution (with Validation & Idempotency) → Error Feedback → State & DB Checkpoint → Stop Condition`**.
  - Rèn luyện kỹ năng thiết kế **Safety Guardrails ở tầng vòng lặp**: trần số bước (`max_steps`), trần ngân sách (`max_cost_usd`), timeout từng tool và bộ phát hiện gọi lặp vô nghĩa (`duplicate_call_signature`).
- **Prerequisites**:
  - Hoàn thành `B3-T01` (đã có `ToolRegistry`, bảng `agent_runs` & `agent_steps` trên Neon Postgres).
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Thiết kế Khung Trạng Thái & Chữ Ký Lớp `PurePythonAgentRunner`)**:
     - Vẽ Sequence Diagram luồng tương tác giữa `AgentRunner`, `LLMClient`, `ToolRegistry` và `AgentRunRepository (Postgres)`.
     - Định nghĩa Pydantic model `PureAgentState` trong `app/agents/pure_python/state.py`:
       ```python
       # Khung tham khảo cấu trúc dữ liệu (Bạn tự gõ và hoàn thiện chi tiết validation)
       class StepRecord(BaseModel):
           step_number: int
           thought: str | None = None
           tool_name: str | None = None
           tool_args: dict[str, Any] | None = None
           observation: str | None = None
           is_error: bool = False
           latency_ms: int = 0

       class PureAgentState(BaseModel):
           run_id: UUID
           workspace_id: UUID
           user_goal: str
           status: Literal["RUNNING", "WAITING_APPROVAL", "COMPLETED", "FAILED", "STOPPED_MAX_STEPS", "STOPPED_BUDGET"]
           messages: list[dict[str, Any]]
           steps: list[StepRecord] = Field(default_factory=list)
           current_step: int = 0
           max_steps: int = 6
           max_cost_usd: float = 0.03
           accumulated_cost_usd: float = 0.0
           seen_call_signatures: dict[str, int] = Field(default_factory=dict)
           final_answer: str | None = None
       ```
  2. **Bước 2 (Buổi tối — Gõ tay Vòng lặp Lõi `run()` trong `app/agents/pure_python/runner.py`)**:
     - Khởi tạo bản ghi `agent_runs` trong Postgres với `status="RUNNING"`.
     - Trong vòng lặp `while state.current_step < state.max_steps:`:
       - **Kiểm tra Ngân sách đầu bước**: Nếu `state.accumulated_cost_usd >= state.max_cost_usd` → đổi `status = "STOPPED_BUDGET"`, lưu DB và thoát an toàn.
       - **Pha `Think`**: Gọi LLM kèm `tools = registry.to_openai_tools()` (ở `B3-T02` tạm chỉ bật hoặc tự chạy các `READ_ONLY` + `create_task` trong môi trường test; chốt chặn `WAITING_APPROVAL` có thể thêm cờ dừng sơ bộ để cảm nhận trước). Cộng dồn token & `accumulated_cost_usd` ngay sau mỗi lệnh gọi LLM.
       - **Điều kiện dừng tự nhiên (`Stop Condition`)**: Nếu phản hồi của LLM **không** có `tool_calls` và có nội dung trả lời cuối cùng → gán `state.final_answer`, cập nhật `status = "COMPLETED"` xuống Postgres và kết thúc vòng lặp!
       - **Pha `Act & Validate` (Hỗ trợ cả trường hợp LLM sinh nhiều `tool_calls` trong 1 lượt)**:
         - Với mỗi `tool_call` trong `assistant_msg.tool_calls`:
           - Tính `call_signature = hashlib.sha256(f"{tool_name}:{canonical_json(raw_args)}".encode()).hexdigest()`.
           - **Chống lặp kẹt**: Nếu `seen_call_signatures[call_signature] >= 2` (Agent cố gọi y hệt 1 lệnh với y hệt tham số đến lần thứ 3!), **không gọi lại tool thật** mà trả ngay một `tool` message cảnh báo: `"[LOOP_GUARD] Bạn đã gọi công cụ này với cùng tham số 2 lần trước đó. Hãy sử dụng kết quả đã có hoặc đổi hướng tiếp cận."`
           - **Parse JSON & Pydantic Validation**: Nếu LLM sinh JSON lỗi cú pháp hoặc thiếu trường bắt buộc của `args_schema`, bắt `JSONDecodeError` / `ValidationError` và gói thành chuỗi lỗi rõ ràng trả về trong `role: "tool", tool_call_id: ...` kèm `is_error = True` (tuyệt đối **không** để văng `500 Internal Server Error` làm chết vòng lặp!).
           - **Idempotency cho Mutating Tool**: Tạo `idempotency_key = f"{state.run_id}:{step}:{tool_call.id}"`; kiểm tra trong bảng `agent_steps` trước khi chạy để đảm bảo nếu hàm `resume/retry` chạy lại không tạo trùng dữ liệu.
           - Thực thi `handler` với giới hạn thời gian (`asyncio.wait_for(..., timeout=spec.timeout_seconds)`).
       - **Pha `State Update & Checkpoint`**: Ghi từng `agent_steps` và cập nhật `agent_runs` xuống Neon Postgres ngay cuối mỗi vòng `while`.
     - Nếu thoát vòng `while` mà chưa `COMPLETED` → đánh dấu `status = "STOPPED_MAX_STEPS"` và gọi 1 lượt LLM cuối cùng (`tool_choice="none"`) yêu cầu tóm tắt những gì đã tìm được và những gì còn dang dở cho người dùng.
  3. **Bước 3 (Cuối tuần — Viết `FakeScriptedLLM` & Kiểm thử Tất định bằng `pytest`)**:
     - Tạo lớp `FakeScriptedLLM` nhận vào một danh sách kịch bản phản hồi định sẵn theo từng lượt gọi.
     - Viết 5 test cases kiểm chứng: *(1) Happy path 3 bước (tìm SOP → đọc danh sách task → kết luận); (2) LLM truyền sai kiểu tham số ở bước 1, nhận Error Feedback rồi tự truyền đúng ở bước 2; (3) LLM trả về 2 parallel tool calls trong cùng 1 lượt; (4) Agent bị chặn đứng ở đúng `max_steps=4`; (5) Agent gọi trùng 1 tham số 3 lần bị `[LOOP_GUARD]` bẻ lái*.
- **Recommended Resources**:
  - OpenAI Docs — *Function Calling* (Đọc kỹ mục *Handling function calls*, *Parallel function calling* và sơ đồ vòng đời 4 bước — 40 phút).
  - Pydantic v2 Docs — *Error Handling* (`ValidationError.errors()` để trích xuất thông báo lỗi gọn sạch gửi ngược lại cho LLM — 20 phút).
- **Practical Exercise**:
  - Kết nối `PurePythonAgentRunner` với Neon Postgres thật và model `gpt-4.1-mini` / `gpt-4o-mini`, giao 1 yêu cầu thực tế: *"Tìm trong kho tài liệu SOP quy định về thời hạn phản hồi sự cố tài khoản VIP, sau đó kiểm tra các task đang ở trạng thái OPEN trong workspace hiện tại xem task nào đang vi phạm hoặc thiếu hạn xử lý, rồi tạo 1 task nhắc nhở tổng hợp."* Mở bảng `agent_steps` trên Neon kiểm tra từng dòng vết thực thi!
  - **🔥 Twist Challenge (15 phút — Chống học vẹt)**: Giả lập tình huống hàm `search_sop_chunks` bất ngờ bị treo mạng 15 giây (`asyncio.sleep(15)`). Hãy đảm bảo `timeout_seconds=3.0` của `ToolSpec` cắt đứt lệnh gọi đúng giây thứ 3, ghi nhận `is_error=True` vào `agent_steps`, và trả về thông điệp `[TOOL_TIMEOUT]` để Agent không bị treo cứng mà vẫn tổng hợp được báo cáo từ danh sách task hiện có kèm ghi chú *"Không truy xuất được kho SOP do quá thời gian chờ"*.
  - **🎯 Câu hỏi Reverse Grill**: *"Nếu trong 1 lượt phản hồi, LLM trả về `assistant_message` có mảng `tool_calls` gồm 2 phần tử (`call_A` và `call_B`), nhưng ở bước thực thi `call_A` bị lỗi exception làm code của bạn `continue` nhảy sang vòng `while` tiếp theo mà quên đẩy message `role='tool'` cho `call_B` vào `state.messages`, chuyện gì sẽ xảy ra ở lệnh gọi OpenAI API kế tiếp?"*
- **Expected Output**:
  - Trọn bộ module `app/agents/pure_python/` (`state.py`, `runner.py`, `repository.py`).
  - Bộ kiểm thử `tests/agents/test_pure_python_loop.py` với ít nhất 6 kịch bản (gồm bài Twist Timeout).
  - Ảnh chụp hoặc bản dump SQL từ bảng `agent_runs` và `agent_steps` của 1 ca chạy thật trên Neon Postgres.
- **Acceptance Criteria**:
  - [ ] `0` dòng import từ `langchain` hay `langgraph` trong toàn bộ thư mục `app/agents/pure_python/`.
  - [ ] Mọi lỗi JSON sai, thiếu field Pydantic, Tool ném `RuntimeError` hoặc `TimeoutError` đều được bắt gọn và biến thành `tool` message có cấu trúc, không làm crash tiến trình Python.
  - [ ] Có tính toán `accumulated_cost_usd` chính xác dựa trên `usage.prompt_tokens` và `usage.completion_tokens` của từng bước.
  - [ ] Toàn bộ 6 `pytest` chạy xong trong `< 3 giây` với `0` lệnh gọi mạng ra ngoài (nhờ `FakeScriptedLLM`).

---

### TASK CARD `B3-T03`

- **Task ID**: `B3-T03`
- **Task Name**: Nâng Cấp Pure Python Agent Với `Planning (Task Decomposition)` & `Bounded Self-Reflection`
- **Priority**: `P1` *(Quan trọng — Lõi `Plan` schema là `P0` vì sẽ tái sử dụng nguyên vẹn sang LangGraph ở `B3-T04`)*
- **Estimated Time**: **Tổng ~8.0 giờ** *(Nửa cuối Tuần 10)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `2.5 giờ` (3 phiên × 45–50p nghiên cứu mẫu *Evaluator-Optimizer* của Anthropic, so sánh *ReAct* vs *Plan-and-Execute*, thiết kế Pydantic schema cho `ExecutionPlan` và `CritiqueResult`).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `5.5 giờ` (2 buổi tối × 1.75h + 2h cuối tuần gõ tay `Planner`, `PlanTracker` và `Reflector` tích hợp vào vòng lặp Pure Python).
- **Description**:
  Khi giao một yêu cầu gồm 4–5 ý nhỏ, vòng lặp ReAct đơn thuần ở `B3-T02` rất dễ làm xong 2 ý đầu rồi "quên" mất ý thứ 3 hoặc kết luận vội vàng thiếu trích dẫn nguồn. Ở Task này, bạn bổ sung 2 năng lực nhận thức bậc cao vào chính kiến trúc Pure Python của mình:
  1. **Explicit Planning & Task Decomposition**: Trước khi lao vào gọi tool, Agent phân rã yêu cầu thành danh sách `PlanStep` có thứ tự, điều kiện hoàn thành rõ ràng, lưu vào cột `plan_json` của `agent_runs` và cập nhật trạng thái từng mục (`PENDING → IN_PROGRESS → DONE / BLOCKED`) sau mỗi vòng lặp.
  2. **Bounded Self-Reflection (Evaluator-Optimizer)**: Trước khi trả `final_answer` cho người dùng, một bước `Reflect` kiểm tra bản nháp đối chiếu với danh sách `PlanStep` và quy tắc trích dẫn RAG; nếu thiếu sót thì yêu cầu vòng lặp bổ sung tối đa `max_reflections = 2` lần.
- **Learning Objective**:
  - Thiết kế được cấu trúc dữ liệu `ExecutionPlan` tách biệt khỏi dòng chat thô giúp Agent giữ vững "la bàn mục tiêu" qua nhiều bước dài.
  - Hiểu cách ngăn chặn bệnh "tự khen vô nghĩa" hoặc "tự chê vô tận" của bước Reflection thông qua Rubric kiểm định cụ thể + bộ đếm `reflection_count <= max_reflections`.
- **Prerequisites**:
  - Hoàn thành `B3-T02` (`PurePythonAgentRunner` đã chạy ổn định).
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Thiết kế Pydantic Schemas cho Kế hoạch & Phản biện)**:
     - Tạo `app/agents/schemas/planning.py` (đặt ở thư mục dùng chung `schemas/` để Tuần 11 dùng lại ngay cho LangGraph!):
       - `PlanItem`: `step_id (int)`, `title (str)`, `expected_tool_or_action (str)`, `acceptance_check (str)`, `status (Literal["PENDING", "IN_PROGRESS", "DONE", "SKIPPED"])`, `evidence_note (str | None)`.
       - `ExecutionPlan`: `goal_summary (str)`, `complexity (Literal["SIMPLE", "MULTI_STEP"])`, `items (list[PlanItem])` (giới hạn `max_length=6` để chống Agent vẽ kế hoạch 20 bước viển vông!).
       - `ReflectionVerdict`: `is_satisfactory (bool)`, `missing_requirements (list[str])`, `unverified_claims (list[str])`, `next_correction_instruction (str | None)`.
  2. **Bước 2 (Buổi tối — Cài đặt Pha `Plan` & Cập nhật Kế hoạch Động)**:
     - Thêm pha khởi đầu trước vòng lặp thực thi: gọi Structured Output sinh `ExecutionPlan`.
     - **Tối ưu thông minh (Adaptive Bypass)**: Nếu `plan.complexity == "SIMPLE"` (chỉ có 1 bước đơn giản, ví dụ *"Liệt kê các task của dự án X"*), bỏ qua bước Reflection cuối để tiết kiệm 50% độ trễ và chi phí token!
     - Trong mỗi bước của vòng lặp thực thi, chèn bản tóm tắt gọn của `ExecutionPlan` hiện tại (mục nào đã `DONE`, mục nào còn `PENDING`) vào system/developer context để LLM luôn biết mình đang đứng ở đâu trong bức tranh tổng thể.
  3. **Bước 3 (Buổi tối & Cuối tuần — Cài đặt Pha `Bounded Reflection`)**:
     - Khi Executor định chốt `draft_final_answer` cho bài toán `MULTI_STEP`:
       - Nếu `state.reflection_count < state.max_reflections` (mặc định `max_reflections = 2`): gọi hàm `evaluate_draft(user_goal, plan, draft_final_answer, collected_observations)` trả về `ReflectionVerdict`.
       - Nếu `verdict.is_satisfactory == True`: chốt `final_answer = draft_final_answer` và kết thúc `COMPLETED`.
       - Nếu `verdict.is_satisfactory == False`: tăng `state.reflection_count += 1`, đẩy `verdict.next_correction_instruction` vào vòng lặp để Agent gọi thêm tool bù dữ liệu còn thiếu (vẫn chịu sự kiểm soát cứng của tổng `max_steps` và `max_cost_usd`!).
- **Recommended Resources**:
  - Anthropic Engineering — *Building Effective Agents* (Đọc kỹ mục *Workflow: Orchestrator-workers* & *Workflow: Evaluator-optimizer* — 30 phút).
  - OpenAI Docs — *Structured Outputs* (Ôn lại cách ép Pydantic schema `response_format` cho `ExecutionPlan` và `ReflectionVerdict` — 20 phút).
- **Practical Exercise**:
  - Đưa một yêu cầu có "bẫy thiếu dữ kiện" gồm 3 vế: *(1) Tra cứu quy chuẩn đặt mã chiến dịch Marketing trong SOP, (2) Kiểm tra danh sách task chiến dịch tháng này xem mã nào viết sai quy chuẩn, (3) Tính tỷ lệ % task sai quy chuẩn và trích dẫn rõ mã đoạn SOP làm căn cứ*. Quan sát log khi nháp đầu tiên quên ghi mã đoạn trích dẫn SOP → `Reflector` bắt lỗi `unverified_claims` → Agent tự bổ sung trích dẫn ở vòng sửa thứ 1 rồi PASS!
  - **🔥 Twist Challenge (15 phút)**: Cố tình giao một yêu cầu mà kho SOP hiện tại **hoàn toàn không có tài liệu nào đề cập** (ví dụ: *"Tra cứu quy định hoàn tiền thị trường Brazil trong SOP"*). Hãy tinh chỉnh prompt & rubric của `Reflector` sao cho khi Agent đã tìm kiếm và trả lời trung thực *"Kho tài liệu hiện chưa có SOP cho thị trường Brazil"*, `Reflector` phải công nhận đây là câu trả lời trung thực hợp lệ (`is_satisfactory = True`) thay vì bắt Agent đi tìm lại đến cháy `max_reflections` hoặc ép Agent bịa ra quy định!
  - **🎯 Câu hỏi Reverse Grill**: *"Điều gì xảy ra nếu `max_reflections = 2` nhưng `current_step` đã chạm sát `max_steps`? Giữa hai bộ đếm `reflection_count` và `max_steps`, chốt chặn nào phải có quyền ưu tiên cao hơn để bảo vệ ví tiền hệ thống?"*
- **Expected Output**:
  - Module `app/agents/schemas/planning.py` + nâng cấp `planner.py` và `reflector.py` trong `app/agents/pure_python/`.
  - Unit tests `tests/agents/test_planning_and_reflection.py` kiểm chứng cả nhánh `SIMPLE` bypass, nhánh tự sửa 1 lần thành công và nhánh trung thực khi thiếu dữ liệu SOP.
- **Acceptance Criteria**:
  - [ ] Cột `plan_json` trong bảng `agent_runs` lưu rõ trạng thái chuyển dịch `PENDING → DONE` của từng mục con.
  - [ ] Bộ đếm `reflection_count` không bao giờ vượt quá `max_reflections`, và tổng số bước không bao giờ vượt quá `max_steps`.
  - [ ] Không bị hiện tượng Reflector ép Agent bịa thông tin (hallucination) khi kho RAG thật sự không có dữ liệu.

---

### TASK CARD `B3-T04`

- **Task ID**: `B3-T04`
- **Task Name**: Chuyển Đổi Kiến Trúc Sang `LangGraph v1.2+`: `StateGraph`, Typed State Reducers & Conditional Routing
- **Priority**: `P0` *(Bắt buộc — Điểm chuyển giao từ code thủ công lên Framework chuẩn công nghiệp)*
- **Estimated Time**: **Tổng ~9.5 giờ** *(Tuần 11 — Phần 1)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `3.0 giờ` (4 phiên × 45p đọc tài liệu chính thức LangGraph `Overview` & `Graph API`: State, Reducers, Nodes, Normal/Conditional Edges, `Command`; lập bảng ánh xạ từng hàm của Pure Python sang từng Node của LangGraph).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `6.5 giờ` (3 buổi tối × 1.75h + 1.25h cuối tuần cài `langgraph>=1.2`, tự gõ tay `WorkAgentState`, 5 Nodes, các hàm routing và test đồ thị).
- **Description**:
  Sau 2 tuần tự gõ vòng lặp `while` thủ công, giờ là lúc bạn bước sang **`LangGraph` (`v1.2+`)** với tâm thế của một người đã nhìn thấu ruột gan cỗ máy! Bạn sẽ tái cấu trúc toàn bộ `PurePythonAgentRunner` thành một đồ thị trạng thái tường minh **`StateGraph`**, tận dụng lại 100% `ToolRegistry` và `ExecutionPlan`/`ReflectionVerdict` schemas đã viết. Đặc biệt, ngay tại điểm vào đồ thị (`START`), bạn sẽ đặt một **`triage_router_node`** để hiện thực hóa triết lý Hybrid: yêu cầu đơn giản/cố định được bẻ lái sang nhánh Workflow nhanh, yêu cầu đa bước phức tạp mới đi vào chu trình `planner → executor ⇄ tools → synthesizer`.
- **Learning Objective**:
  - Làm chủ 3 trụ cột cốt lõi của LangGraph Graph API: **`State`** (`TypedDict` kết hợp `Annotated` reducers), **`Nodes`** (pure/isolated state-transition functions trả về partial dict update) và **`Edges`** (`add_edge`, `add_conditional_edges`, `START`, `END`, `Command`).
  - Hiểu sâu cơ chế **Reducer** (tại sao ghi `return {"messages": [new_msg]}` với `Annotated[list[AnyMessage], add_messages]` lại là nối thêm chứ không ghi đè mất lịch sử cũ, còn trường không có `Annotated` thì bị ghi đè).
  - Biết xuất và kiểm tra trực quan cấu trúc đồ thị bằng `graph.get_graph().draw_mermaid()`.
- **Prerequisites**:
  - Hoàn thành `B3-T01`, `B3-T02`, `B3-T03` (nắm chắc vòng lặp Python thuần, `ToolRegistry` và Pydantic schemas).
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Lập Bảng Ánh Xạ 1-1 & Vẽ Sơ Đồ Đồ Thị Mục Tiêu)**:
     - Đọc LangGraph `Graph API` theo Guided Pointer ở Mục 9.
     - Vẽ sơ đồ các Nodes và Conditional Edges sẽ xây dựng trong `app/agents/langgraph_v03/`:
       ```mermaid
       flowchart LR
           START((START)) --> Router["triage_router_node"]
           Router -- "route == 'fast_workflow'" --> FastWF["fast_workflow_node"]
           FastWF --> END((END))
           Router -- "route == 'agent_loop'" --> Planner["planner_node"]
           Planner --> Executor["executor_node"]
           Executor -- "has_tool_calls & within_budget" --> Tools["tool_execution_node"]
           Tools --> Executor
           Executor -- "no_tool_calls OR budget_reached" --> Synth["synthesizer_node"]
           Synth --> END
       ```
       *(Ở `B3-T06` và `B3-T07`, bạn sẽ cắm thêm `reviewer_node` và `approval_gate_node` vào chính đồ thị sạch sẽ này mà không phải đập đi viết lại hàm `while` khổng lồ như ở bản Python thuần — lúc đó bạn sẽ cảm nhận rõ nhất sức mạnh kiến trúc của `StateGraph`!)*
  2. **Bước 2 (Buổi tối — Cài đặt `langgraph` qua `uv` & Định nghĩa `WorkAgentState`)**:
     - Chạy `uv add "langgraph>=1.2"` (giữ môi trường tinh gọn; có thể dùng `langchain-core` đi kèm cho `AnyMessage` / `add_messages` hoặc custom reducer sạch với OpenAI message dicts — khuyến nghị dùng `Annotated[list[AnyMessage], add_messages]` chuẩn của LangGraph để tương thích mượt với các tính năng `trim_messages` ở `B3-T05`).
     - Tạo `app/agents/langgraph_v03/state.py`: định nghĩa `WorkAgentState(TypedDict)` gồm:
       - `messages: Annotated[list[AnyMessage], add_messages]`
       - `workspace_id: str`
       - `user_goal: str`
       - `route_mode: Literal["fast_workflow", "agent_loop"]`
       - `plan: dict[str, Any] | None` *(tuần tự hóa từ `ExecutionPlan.model_dump()` để JSON-serializable 100% cho PostgresSaver!)*
       - `step_count: int`
       - `max_steps: int`
       - `accumulated_cost_usd: float`
       - `max_cost_usd: float`
       - `seen_signatures: dict[str, int]`
       - `working_notes: list[str]`
       - `final_answer: str | None`
       - `stop_reason: str | None`
  3. **Bước 3 (Buổi tối & Cuối tuần — Gõ tay Từng Node & Hàm Điều Hướng Conditional Edges)**:
     - Tạo `app/agents/langgraph_v03/nodes.py` và `graph.py`:
       - **Quy tắc vàng khi viết Node trong LangGraph**: Tuyệt đối **KHÔNG** viết `state["step_count"] += 1` trực tiếp (mutate in-place)! Luôn trả về dictionary chứa phần thay đổi: `return {"step_count": state["step_count"] + 1, ...}`.
       - Viết `tool_execution_node` bọc trực tiếp `ToolRegistry` của bạn (giữ nguyên toàn bộ kỷ luật Pydantic validation, timeout, loop signature guard và error-to-ToolMessage feedback đã rèn ở `B3-T02`!).
       - Viết hàm điều hướng `route_after_executor(state: WorkAgentState) -> Literal["tool_execution_node", "synthesizer_node"]`: kiểm tra tin nhắn cuối có `tool_calls` không, và kiểm tra `step_count < max_steps` cùng `accumulated_cost_usd < max_cost_usd`.
       - Compile đồ thị bước đầu với `InMemorySaver()` chỉ để chạy unit test cấu trúc đồ thị ở `B3-T04` (ngay sang `B3-T05` sẽ thay bằng `PostgresSaver` trên Neon).
- **Recommended Resources**:
  - LangGraph Official Docs — *Overview* & *Graph API (State, Nodes, Edges, Reducers, Command)* (Đọc 2x40 phút ban ngày).
- **Practical Exercise**:
  - Viết script nhỏ gọi `compiled_graph.get_graph().draw_mermaid()`, lưu sơ đồ tự sinh vào `docs/diagrams/langgraph-v03-base.mmd` và kiểm tra từng mũi tên rẽ nhánh có khớp 100% với thiết kế của bạn không.
  - Chạy cùng 1 bài toán 3 bước đã test ở `B3-T02` trên cả `PurePythonAgentRunner` và `LangGraph` `StateGraph`, so sánh kết quả đầu ra và số dòng code điều hướng.
  - **🔥 Twist Challenge (15 phút)**: Thêm một custom reducer hàm `merge_cost(current: float, delta: float) -> float` áp dụng cho trường `accumulated_cost_usd: Annotated[float, merge_cost]` sao cho mỗi Node gọi LLM chỉ cần trả về `{"accumulated_cost_usd": call_cost_usd}` (phần chi phí phát sinh của riêng node đó) thay vì mỗi node phải tự đọc giá trị cũ cộng tay (rất dễ sai khi sau này chạy 2 nodes song song ở Board 04!). Viết 1 `pytest` kiểm chứng tổng tiền cộng dồn chính xác qua 3 nodes.
  - **🎯 Câu hỏi Reverse Grill**: *"Tại sao mọi dữ liệu đặt vào `WorkAgentState` bắt buộc phải JSON/msgpack-serializable (ví dụ: không được nhét trực tiếp `db_session` hay `httpx.AsyncClient` đang mở vào trong `WorkAgentState`)? Nếu muốn truyền dependency như `db_pool` hay `llm_client` vào các Nodes thì truyền qua cơ chế nào của LangGraph?"*
- **Expected Output**:
  - Thư mục `app/agents/langgraph_v03/` (`state.py`, `nodes.py`, `graph.py`).
  - File sơ đồ đồ thị `docs/diagrams/langgraph-v03-base.mmd` xuất tự động từ code.
  - Bộ test `tests/agents/test_langgraph_state_and_routing.py`.
- **Acceptance Criteria**:
  - [ ] Không có bất kỳ thao tác mutate state in-place nào bên trong các hàm Node; không nhét đối tượng non-serializable (DB connection, client socket) vào `WorkAgentState`.
  - [ ] Nhánh `fast_workflow` và nhánh `agent_loop` được định tuyến chính xác qua `add_conditional_edges`.
  - [ ] Custom reducer và `add_messages` hoạt động chuẩn xác; toàn bộ unit tests đạt `PASSED`.

---

### TASK CARD `B3-T05`

- **Task ID**: `B3-T05`
- **Task Name**: Short-Term Persistence Với `PostgresSaver` Trên Neon Serverless (`< 250MB RAM`) & Quản Trị Ngân Sách Context Window
- **Priority**: `P0` *(Bắt buộc — Đảm bảo hệ thống sống sót qua restart trên máy RAM <= 8GB và không cháy token khi hội thoại dài)*
- **Estimated Time**: **Tổng ~8.5 giờ** *(Nửa cuối Tuần 11 & Đầu Tuần 12)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `2.5 giờ` (3 phiên × 45–50p đọc LangGraph `Persistence` docs + cấu hình `AsyncPostgresSaver` với `psycopg_pool` cho Serverless Postgres như Neon + thiết kế chiến lược `Context Window Trimming`).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `6.0 giờ` (2 buổi tối × 1.75h + 2.5h cuối tuần tích hợp `langgraph-checkpoint-postgres`, tối ưu connection pool cho Neon và viết bộ lọc nén context trước khi gọi LLM).
- **Description**:
  `InMemorySaver` mất trắng toàn bộ trí nhớ ngay khi tiến trình Uvicorn reload hoặc tắt máy, và nếu để hàng trăm phiên chạy dài trong RAM thì máy `RAM <= 8GB` của bạn sẽ cạn bộ nhớ. Ở Task này, bạn nâng cấp tầng Persistence của đồ thị lên **`PostgresSaver` / `AsyncPostgresSaver`** (`langgraph-checkpoint-postgres`) kết nối thẳng lên **Neon Serverless PostgreSQL**. Đồng thời, bạn giải quyết bài toán kỹ thuật cực kỳ thực tế: **Context Bloat** — khi Agent chạy đến bước thứ 6, mảng `messages` chứa hàng chục ngàn ký tự JSON kết quả từ RAG và danh sách Task cũ; nếu cứ tống nguyên mảng `messages` vào LLM ở mỗi bước, token tăng theo cấp số cộng $O(N^2)$! Bạn sẽ cài đặt cơ chế **Context Window Budgeting** để tách *Full State lưu trong Checkpoint* khỏi *Trimmed Prompt gửi lên LLM*.
- **Learning Objective**:
  - Cài đặt và vận hành `AsyncPostgresSaver` với `AsyncConnectionPool` (`psycopg` v3) tối ưu cho Serverless Postgres (`min_size=1, max_size=4`, `autocommit=True`, xử lý cold-start/idle connection của Neon mượt mà, RAM cục bộ `< 200MB`).
  - Nắm vững khái niệm `thread_id`, `checkpoint_id`, `graph.aget_state(config)` và `graph.aget_state_history(config)`.
  - Thiết kế bộ nén ngữ cảnh thông minh (`build_llm_context_messages(state)`): giữ nguyên System Prompt + User Goal + ExecutionPlan + `working_notes` cô đọng + $K$ lượt tool gần nhất, đồng thời cắt gọn (compact) các `ToolMessage` cũ quá dài mà không làm gãy cặp ghép `assistant(tool_calls) ↔ tool(tool_call_id)` của OpenAI API!
- **Prerequisites**:
  - Hoàn thành `B3-T04` (`StateGraph` cơ bản đã chạy với `InMemorySaver`) và có connection string Neon PostgreSQL từ Board 01–02.
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Nghiên cứu `PostgresSaver` & Quy tắc Cặp Đôi `tool_calls` Khi Trim Messages)**:
     - Đọc tài liệu LangGraph `Persistence` theo Guided Pointer ở Mục 9.
     - **Lưu ý bẫy kỹ thuật cực quan trọng khi cắt tỉa lịch sử (`Context Trimming`)**: Trong OpenAI API, một `ToolMessage` không bao giờ được phép đứng mồ côi nếu `AIMessage` chứa `tool_calls` sinh ra nó vừa bị cắt bỏ ở điểm ranh giới! Và ngược lại, một `AIMessage` có `tool_calls` phải đi kèm đầy đủ các `ToolMessage` tương ứng ngay sau nó. Hãy vẽ ra giấy thuật toán cắt theo *Turn Group* (nhóm trọn cụm `AIMessage[tool_calls] + list[ToolMessage]`) và thay thế nội dung các `ToolMessage` từ 3 bước trước bằng bản tóm tắt ngắn `<300 ký tự` khi tạo mảng message tạm thời gửi cho LLM.
  2. **Bước 2 (Buổi tối — Cài đặt `langgraph-checkpoint-postgres` & Lifespan Pool Siêu Nhẹ Cho Neon)**:
     - Chạy `uv add langgraph-checkpoint-postgres "psycopg[binary,pool]>=3.2"`.
     - Viết module `app/agents/langgraph_v03/checkpointer.py`:
       - Cấu hình `AsyncConnectionPool` với `conninfo=settings.NEON_DATABASE_URL`, `min_size=1`, `max_size=4`, `kwargs={"autocommit": True, "prepare_threshold": 0}` (`prepare_threshold=0` rất quan trọng khi đi qua PgBouncer/Pooler `-pooler` của Neon Serverless để tránh lỗi prepared statement!).
       - Khởi tạo `checkpointer = AsyncPostgresSaver(pool)` và chạy `await checkpointer.setup()` một lần duy nhất trong startup lifespan (hoặc script khởi tạo) để tạo các bảng chuẩn `checkpoints`, `checkpoint_blobs`, `checkpoint_writes` trên Neon.
  3. **Bước 3 (Buổi tối & Cuối tuần — Cài đặt `ContextBudgetManager` & Kiểm chứng Khôi phục Xuyên Tiến Trình)**:
     - Tạo `app/agents/langgraph_v03/context_budget.py`:
       - Viết hàm `prepare_messages_for_llm(state: WorkAgentState, max_recent_tool_groups: int = 2, max_old_tool_chars: int = 280) -> list[AnyMessage]`.
       - Hàm này **KHÔNG** xóa dữ liệu khỏi `WorkAgentState["messages"]` (để lịch sử audit/checkpoint trên Postgres vẫn đầy đủ 100%), mà chỉ tạo ra bản view gọn nhẹ ngay trước lệnh gọi `llm.ainvoke(...)` bên trong `executor_node`!
     - Viết bài kiểm thử thực tế với 2 lần khởi tạo Graph tách biệt dùng chung `thread_id = "workspace-demo-thread-01"`: Lượt 1 giao việc → đóng Graph → khởi tạo instance Graph mới nối vào Neon → Lượt 2 hỏi tiếp *"Trong các task bạn vừa tìm được ở bước trước, task nào có hạn chót gần nhất?"* và kiểm chứng Agent nhớ chính xác nhờ `AsyncPostgresSaver`!
- **Recommended Resources**:
  - LangGraph Official Docs — *Persistence (Threads, Checkpoints, `get_state`, `get_state_history`, `PostgresSaver`)* (40 phút).
  - PyPI / Official Reference — `langgraph-checkpoint-postgres` README (Đọc đúng mục cấu hình `AsyncConnectionPool` & `autocommit=True` — 20 phút).
- **Practical Exercise**:
  - Mở Task Manager / `psutil` trên máy Windows của bạn trong lúc chạy chuỗi hội thoại 3 lượt liên tiếp (mỗi lượt 4–5 bước gọi tool) với Neon Postgres Checkpointer; ghi nhận đỉnh RAM của tiến trình Python và số lượng token prompt ở bước 1 so với bước 6 trước và sau khi bật `ContextBudgetManager`.
  - **🔥 Twist Challenge (15 phút)**: Dùng `graph.aget_state_history(config)` để viết một hàm tiện ích `inspect_thread_timeline(thread_id)` in ra bảng tóm tắt toàn bộ các super-step của một phiên chạy (`step`, `next_node`, `step_count`, `accumulated_cost_usd`, `checkpoint_id`). Sau đó thử lấy `checkpoint_id` của bước thứ 2 truyền vào `config={"configurable": {"thread_id": ..., "checkpoint_id": ...}}` để xem khả năng **Time-Travel Replay** của LangGraph hoạt động ra sao!
  - **🎯 Câu hỏi Reverse Grill**: *"Tại sao khi dùng connection URL dạng `-pooler` (PgBouncer Transaction Pooling) của Neon Serverless với `psycopg` v3, ta phải đặt `prepare_threshold=0` và `autocommit=True` cho `AsyncPostgresSaver`? Nếu quên 2 tham số này thì lỗi gì sẽ nổ ra khi chạy?"*
- **Expected Output**:
  - Module `app/agents/langgraph_v03/checkpointer.py` và `context_budget.py`.
  - Bằng chứng đo lường: RAM tiến trình Python `< 250MB` và biểu đồ/bảng so sánh số prompt tokens giảm `>= 35%` ở các phiên chạy `>= 6` bước nhờ `ContextBudgetManager`.
  - Integration test `tests/agents/test_postgres_persistence_and_trimming.py`.
- **Acceptance Criteria**:
  - [ ] Các bảng checkpoint được tạo chuẩn trên Neon Serverless Postgres, không dùng SQLite file cục bộ hay RAM-only saver cho môi trường chạy thật.
  - [ ] Hội thoại đa lượt cùng `thread_id` giữ nguyên mạch ngữ cảnh sau khi tắt hoàn toàn tiến trình Python rồi bật lại.
  - [ ] `prepare_messages_for_llm` không bao giờ tạo ra `ToolMessage` mồ côi gây lỗi `400 Bad Request` từ OpenAI API.

---

### TASK CARD `B3-T06`

- **Task ID**: `B3-T06`
- **Task Name**: Long-Term Cross-Thread Memory & Bounded Reflection Node (`Evaluator-Optimizer`) Trong LangGraph
- **Priority**: `P1` *(Quan trọng — Hoàn thiện năng lực Memory 2 tầng và tự kiểm soát chất lượng đầu ra trước khi xuất báo cáo)*
- **Estimated Time**: **Tổng ~8.0 giờ** *(Giữa & Cuối Tuần 12)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `2.5 giờ` (3 phiên × 45–50p đọc tài liệu LangGraph `Memory` phân biệt *Short-term Thread Memory* vs *Long-term Cross-thread Store* + thiết kế bảng/namespace cho *Workspace Rules & Preferences*).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `5.5 giờ` (2 buổi tối × 1.75h + 2h cuối tuần cài đặt Long-term Memory Store trên Neon Postgres và cắm `reviewer_node` vào `StateGraph`).
- **Description**:
  Ở `B3-T05`, `PostgresSaver` giúp Agent nhớ mọi thứ **bên trong 1 `thread_id`** (Short-term / Session Memory). Nhưng sang ngày hôm sau, khi bạn mở một phiên làm việc mới (`thread_id` mới), Agent không nên bắt bạn nhắc lại những quy tắc cốt lõi như: *"Mọi báo cáo vận hành của dự án SkyRealms luôn phải nhóm theo 3 mức ưu tiên P0/P1/P2 và giữ nguyên thuật ngữ tiếng Anh của tên vật phẩm"*. Ở Task này, bạn triển khai **Long-term Cross-thread Memory** gắn theo `workspace_id` trên Neon Postgres (dùng `AsyncPostgresStore` của LangGraph hoặc bảng `workspace_memories` tích hợp `pgvector` từ Board 02), đồng thời đưa mô hình **`Evaluator-Optimizer` (`reviewer_node`)** đã học ở `B3-T03` vào `StateGraph` một cách thanh thoát.
- **Learning Objective**:
  - Phân biệt rõ ràng khi trả lời phỏng vấn và khi thiết kế DB: **Short-term Memory (`Checkpointer` theo `thread_id`)** vs. **Semantic/Fact Long-term Memory (`Store` theo `user_id / workspace_id` xuyên qua mọi `thread_id`)** vs. **Domain Knowledge Base (`RAG pgvector` tài liệu SOP gốc)**.
  - Tránh được thảm họa **"Memory Poisoning"** (Agent tự động lưu nhầm thông tin rác/ảo giác vào Long-term Memory rồi ám ảnh sai lệch ở mọi phiên sau) bằng cách chỉ ghi vào Long-term Memory những `WorkspacePreference / VerifiedRule` rõ ràng.
  - Ghép nối vòng lặp `synthesizer_node → reviewer_node --(revise & revision_count < 2)--> executor_node` gọn sạch trên `StateGraph`.
- **Prerequisites**:
  - Hoàn thành `B3-T03`, `B3-T04`, `B3-T05`.
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Thiết kế Kiến trúc 3 Nguồn Tri Thức Để Không Giẫm Chân Nhau)**:
     - Lập bảng phân ranh giới ngay trong comment đầu file `app/agents/langgraph_v03/memory_store.py`:
       1. *SOP Knowledge (`document_chunks` từ v0.2)*: Văn bản quy định chính thức của công ty → Truy xuất qua `search_sop_chunks` tool.
       2. *Thread Checkpoint (`PostgresSaver` từ `B3-T05`)*: Lịch sử từng bước của nhiệm vụ đang làm dở → Tự động nạp qua `thread_id`.
       3. *Long-term Workspace Memory (`workspace_memories` / `PostgresStore`)*: Sở thích định dạng báo cáo, quy ước đặt tên, bài học rút ra của riêng từng dự án/người dùng → Nạp top-3/top-5 mục khớp ngữ cảnh ở đầu `planner_node` & `reviewer_node`, và cung cấp tool có kiểm soát `save_workspace_preference(category, rule_text)` để lưu quy ước mới.
  2. **Bước 2 (Buổi tối — Cài đặt Long-Term Memory Trên Neon Postgres)**:
     - Triển khai `WorkspaceMemoryRepository` (hoặc bọc `AsyncPostgresStore` từ `langgraph.checkpoint.postgres.aio` theo namespace `("workspace", workspace_id, "preferences")`) lưu trữ trên chính Neon Postgres (0MB dịch vụ phụ!).
     - Cập nhật `planner_node`: tự động đọc danh sách `active_preferences` của `workspace_id` bơm vào phần `[WORKSPACE_CONVENTIONS]` trong system prompt.
  3. **Bước 3 (Buổi tối & Cuối tuần — Tích hợp `reviewer_node` Vào `StateGraph`)**:
     - Thêm trường `revision_count: int` và `max_revisions: int` (mặc định `2`) cùng `review_feedback: str | None` vào `WorkAgentState`.
     - Đối với nhánh `agent_loop` (và `plan.complexity == "MULTI_STEP"`): nối `synthesizer_node → reviewer_node`.
     - Trong `reviewer_node`: kiểm định `draft_answer` dựa trên 3 tiêu chí cứng: *(1) Đã giải quyết đủ mọi `PlanItem` chưa? (2) Có tuân thủ `[WORKSPACE_CONVENTIONS]` từ Long-term Memory chưa? (3) Mọi tuyên bố về quy định SOP có kèm mã trích dẫn `[Doc:...#Chunk:...]` thật từ kết quả tool chưa?*
     - Viết `route_after_reviewer`: nếu `PASSED` hoặc `revision_count >= max_revisions` → đi tới `END` (nếu hết lượt sửa mà vẫn còn điểm chưa chắc chắn, đính kèm cảnh báo minh bạch ở cuối câu trả lời); nếu chưa đạt → tăng `revision_count` và quay về `executor_node` hoặc `synthesizer_node` kèm `review_feedback` cụ thể.
- **Recommended Resources**:
  - LangGraph Official Docs — *Memory (Short-term vs Long-term Memory, Semantic vs Procedural rules, `Store` interface)* (40 phút).
- **Practical Exercise**:
  - Mở `thread_id = "monday-session"`, dạy cho Agent một quy ước: *"Ghi nhớ cho workspace dự án DragonQuest: mọi báo cáo tổng hợp task đều phải có bảng Markdown 4 cột (Mã Task | Rủi ro | Căn cứ SOP | Hành động đề xuất) và tuyệt đối không dịch tên kỹ năng nhân vật sang tiếng Việt."*
  - Sau đó mở một phiên hoàn toàn mới `thread_id = "friday-session"` trên cùng `workspace_id`, chỉ gõ câu ngắn gọn: *"Hãy kiểm tra các task bản địa hóa kỹ năng mới và lập báo cáo tổng hợp cho tôi."* Kiểm chứng Agent tự động áp dụng đúng bảng 4 cột và giữ nguyên tên kỹ năng tiếng Anh!
  - **🔥 Twist Challenge (15 phút)**: Xử lý xung đột trí nhớ (**Memory Update / Deduplication**)! Nếu ở tuần sau trong `thread_id = "next-week"`, người dùng đổi ý: *"Cập nhật lại quy ước workspace DragonQuest: từ nay báo cáo dùng bảng 5 cột (thêm cột Người phụ trách)"*. Hãy đảm bảo `save_workspace_preference` cập nhật đè hoặc đánh dấu `superseded` lên quy tắc cũ cùng `key/topic` thay vì lưu cả hai quy tắc mâu thuẫn nhau ("4 cột" và "5 cột") khiến `reviewer_node` bị tâm thần phân liệt!
  - **🎯 Câu hỏi Reverse Grill**: *"Sự khác nhau cốt lõi giữa việc tra cứu `Long-term Workspace Memory` và tra cứu `SOP RAG Knowledge Base` là gì? Tại sao ta không nhét luôn các lời dặn dò cá nhân của người dùng lẫn lộn vào chung bảng `document_chunks` của tài liệu SOP chính thức?"*
- **Expected Output**:
  - Module `app/agents/langgraph_v03/memory_store.py` và node `reviewer_node` tích hợp hoàn chỉnh trong `nodes.py` & `graph.py`.
  - Bộ test `tests/agents/test_long_term_memory_and_reviewer.py` (bao gồm bài Twist chống mâu thuẫn quy tắc cũ/mới).
- **Acceptance Criteria**:
  - [ ] Quy ước lưu ở `thread_A` được áp dụng chính xác ở `thread_B` cùng `workspace_id`, nhưng **không** bị rò rỉ sang `workspace_id` khác (đảm bảo Multi-tenant isolation!).
  - [ ] Hỗ trợ cập nhật/ghi đè quy ước cũ theo `key` mà không sinh bản ghi mâu thuẫn.
  - [ ] `reviewer_node` có chặn trần cứng `max_revisions = 2`, tuyệt đối không gây lặp vô hạn.

---

### TASK CARD `B3-T07`

- **Task ID**: `B3-T07`
- **Task Name**: Human-in-the-Loop (`interrupt()` & `Command(resume=...)`) — Cổng Phê Duyệt Hành Động Nhạy Cảm
- **Priority**: `P0` *(Bắt buộc — Tính năng "ăn tiền" nhất phân biệt đồ chơi demo với hệ thống Agent dùng thật trong doanh nghiệp)*
- **Estimated Time**: **Tổng ~10.0 giờ** *(Đầu & Giữa Tuần 13)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `3.0 giờ` (4 phiên × 45p đọc sâu tài liệu LangGraph `Interrupts` / `Human-in-the-loop`: nguyên lý thực thi lại từ đầu Node khi resume, thiết kế schema `ApprovalRequest` & 3 quyết định `APPROVE` / `EDIT_ARGS` / `REJECT`).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `7.0 giờ` (3 buổi tối × 1.75h + 1.75h cuối tuần gõ tay `approval_gate_node`, cơ chế tách thực thi `READ_ONLY` vs `SENSITIVE` tools và test pause-restart-resume trên Neon Postgres).
- **Description**:
  Trong công việc vận hành thật, không một giám đốc hay trưởng nhóm nào dám dùng AI Agent nếu nó có quyền tự ý xóa task, sửa hàng loạt hạn chót của team hay gửi báo cáo chốt số liệu mà chưa có người kiểm duyệt! Ở Task này, bạn tích hợp cơ chế **`interrupt()`** và **`Command(resume=...)`** của `LangGraph v1.2+` kết hợp với `AsyncPostgresSaver`. Khi `executor_node` đề xuất gọi bất kỳ `Tool` nào mang nhãn `risk_level == "SENSITIVE"` (ví dụ: `bulk_change_task_status`, `delete_task`, `overwrite_task_plan`), đồ thị sẽ định tuyến qua **`approval_gate_node`**, lưu toàn bộ snapshot xuống Neon Postgres, đóng băng ngay lập tức (giải phóng CPU/RAM = 0!), trả về bản xem trước (**Action Diff Preview**) cho người dùng. Chỉ khi người dùng gửi quyết định (`approve`, `edit`, hoặc `reject`), đồ thị mới thức dậy từ đúng điểm dừng để thực thi hoặc hủy bỏ an toàn.
- **Learning Objective**:
  - Hiểu thấu đáo cơ chế hoạt động nội tại của `interrupt(payload)` trong LangGraph: tại sao phải tách riêng `approval_gate_node` khỏi các tác vụ có side-effect (vì khi `Command(resume=...)` được gọi, LangGraph sẽ chạy lại hàm của node chứa `interrupt()` từ dòng đầu tiên và bơm giá trị `resume` vào kết quả trả về của lệnh `interrupt()`!).
  - Thiết kế trải nghiệm HITL chuẩn Production hỗ trợ đủ **3 nhánh quyết định của con người**:
    1. `APPROVE`: Cho phép chạy đúng tham số Agent đề xuất.
    2. `EDIT`: Người dùng chỉnh lại tham số (ví dụ: Agent đề xuất đổi trạng thái 5 tasks, người dùng bỏ bớt 1 task chỉ duyệt 4 tasks) rồi chạy với tham số đã sửa.
    3. `REJECT` (kèm lý do): Cấm thực thi tool đó, trả lại một `ToolMessage` thông báo `[HUMAN_REJECTED]: <lý do của người dùng>` để Agent ghi nhận và điều chỉnh kết luận văn minh thay vì văng lỗi!
- **Prerequisites**:
  - Hoàn thành `B3-T01` (đã gắn nhãn `READ_ONLY` / `SENSITIVE` trong `ToolRegistry`), `B3-T04` và `B3-T05` (`AsyncPostgresSaver` trên Neon đã chạy).
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Thiết kế Đồ thị Hoàn chỉnh `v0.3` & Hợp đồng Dữ liệu HITL)**:
     - Đọc tài liệu LangGraph `Interrupts` theo Guided Pointer ở Mục 9 (chú ý đặc biệt mục *Rules / Common Pitfalls of `interrupt()`*).
     - Định nghĩa Pydantic schemas trong `app/agents/schemas/hitl.py`:
       - `PendingToolAction`: `tool_call_id (str)`, `tool_name (str)`, `proposed_args (dict)`, `risk_reason (str)`, `impact_preview (str)` (ví dụ: truy vấn nhẹ đọc tên các task sắp bị sửa/xóa để hiển thị rõ cho con người đọc trước khi bấm nút!).
       - `ApprovalInterruptPayload`: `thread_id (str)`, `step_number (int)`, `summary (str)`, `pending_actions (list[PendingToolAction])`, `allowed_decisions (list[Literal["APPROVE", "EDIT", "REJECT"]])`.
       - `HumanApprovalDecision`: `action (Literal["APPROVE", "EDIT", "REJECT"])`, `edited_args_by_call_id (dict[str, dict] | None = None)`, `reviewer_comment (str | None = None)`.
     - Hoàn thiện sơ đồ kiến trúc `StateGraph v0.3` đầy đủ:
       ```mermaid
       flowchart TD
           START((START)) --> Router["triage_router_node"]
           Router -- "fast_workflow" --> FastWF["fast_workflow_node"] --> END((END))
           Router -- "agent_loop" --> Planner["planner_node"]
           Planner --> Executor["executor_node"]
           Executor -- "only READ_ONLY tool_calls" --> SafeTools["tool_execution_node"]
           Executor -- "contains SENSITIVE tool_calls" --> Gate["approval_gate_node<br/>⏸️ interrupt(payload)"]
           Gate -- "APPROVE / EDIT" --> SafeTools
           Gate -- "REJECT (inject rejection ToolMessage)" --> Executor
           SafeTools --> Executor
           Executor -- "done / budget reached" --> Synth["synthesizer_node"]
           Synth -- "SIMPLE plan" --> END
           Synth -- "MULTI_STEP plan" --> Reviewer["reviewer_node"]
           Reviewer -- "needs_revision & count < 2" --> Executor
           Reviewer -- "approved OR max_revisions" --> END
       ```
  2. **Bước 2 (Buổi tối — Gõ tay `approval_gate_node` & Xử lý Hỗn hợp `READ_ONLY` + `SENSITIVE` Calls)**:
     - Xử lý tình huống thực tế tinh tế: Nếu trong cùng 1 lượt, LLM sinh ra 1 lệnh `READ_ONLY` và 1 lệnh `SENSITIVE`, hoặc 2 lệnh `SENSITIVE` cùng lúc:
       - Trong `approval_gate_node`: tạo `ApprovalInterruptPayload` liệt kê rõ toàn bộ các `SENSITIVE` calls đang chờ (cùng bản preview dữ liệu hiện tại trước khi sửa).
       - Gọi `raw_decision = interrupt(payload.model_dump())` và validate kết quả trả về qua `HumanApprovalDecision.model_validate(raw_decision)`.
       - Nếu `APPROVE`: chuyển tiếp sang `tool_execution_node` để thực thi thật.
       - Nếu `EDIT`: cập nhật tham số đã được con người chỉnh sửa vào lệnh thực thi (lưu audit rõ tham số gốc của AI vs tham số con người đã sửa!), rồi chuyển sang `tool_execution_node`.
       - Nếu `REJECT`: tạo các `ToolMessage` tương ứng với từng `tool_call_id` bị từ chối có nội dung `f"[USER_REJECTED_ACTION] Người dùng từ chối thực thi {tool_name}. Lý do: {decision.reviewer_comment}"` để thỏa mãn giao thức `tool_call_id` của OpenAI và quay lại `executor_node` để Agent tổng hợp kết quả theo ý người dùng!
  3. **Bước 3 (Cuối tuần — Thử Thách "Rút Phích Cắm Server" Giữa Lúc Chờ Duyệt)**:
     - Viết kịch bản kiểm thử 2 tiến trình (hoặc đóng hoàn toàn `AsyncConnectionPool` & xóa object `graph` khỏi bộ nhớ, sau đó khởi tạo mới từ đầu nối vào Neon Postgres):
       - Pha 1: Gửi lệnh yêu cầu Agent gom tất cả các task quá hạn sang trạng thái `ESCALATED`. Kiểm tra `result["__interrupt__"]` có chứa đúng danh sách task sắp bị đổi trạng thái, và kiểm tra DB bảng `tasks` lúc này **chưa hề có dòng nào bị sửa**!
       - Pha 2: Khởi tạo lại Graph mới hoàn toàn, gọi `await graph.ainvoke(Command(resume={"action": "EDIT", ...}), config)` → Kiểm tra DB bảng `tasks` chỉ cập nhật đúng những task đã được con người cho phép và Agent trả về báo cáo hoàn tất!
- **Recommended Resources**:
  - LangGraph Official Docs — *Interrupts / Human-in-the-loop (`interrupt`, `Command(resume=...)`, Approve or Reject Tool Calls, Edit Graph State)* (45 phút).
- **Practical Exercise**:
  - Test trọn cả 3 kịch bản `APPROVE`, `EDIT`, `REJECT` trên dữ liệu task dự án mẫu trên Neon Postgres.
  - **🔥 Twist Challenge (15 phút — Chống lỗi Side-Effect chạy 2 lần)**: Giả sử bên trong `approval_gate_node`, trước dòng `decision = interrupt(payload)`, một lập trình viên lỡ viết hàm `await record_audit_event_to_db("REQUESTED_APPROVAL")` mà không có khóa chống trùng. Khi người dùng gọi `Command(resume=...)`, hàm đó sẽ bị gọi thêm 1 lần nữa! Hãy tự chứng minh hiện tượng này bằng 1 bộ đếm trong `pytest` và cấu trúc lại code (tách bước chuẩn bị preview/log sang node trước đó hoặc dùng idempotent key theo `checkpoint/tool_call_id`) để đảm bảo **0 side-effect bị nhân đôi** khi resume!
  - **🎯 Câu hỏi Reverse Grill**: *"Nếu người dùng bỏ quên không bấm Approve suốt 48 giờ, kiến trúc `interrupt()` + `AsyncPostgresSaver` trên Neon tốn bao nhiêu RAM và bao nhiêu Uvicorn worker đang bị giữ trên server của bạn trong suốt 48 giờ đó? Tại sao tuyệt đối không được code HITL bằng kiểu `await asyncio.Event().wait()` nằm trong HTTP request?"*
- **Expected Output**:
  - Module `app/agents/schemas/hitl.py`, `approval_gate_node` trong `nodes.py`, cập nhật định tuyến trong `graph.py`.
  - Sơ đồ đồ thị hoàn chỉnh `docs/diagrams/langgraph-v03-full-hitl.mmd` xuất từ `draw_mermaid()`.
  - Bộ test `tests/agents/test_human_in_the_loop.py` kiểm chứng đủ 3 nhánh `APPROVE`, `EDIT`, `REJECT`, survive restart và Twist 0 duplicate side-effect.
- **Acceptance Criteria**:
  - [ ] `100%` các tools mang nhãn `SENSITIVE` không bao giờ tự chạy nếu chưa đi qua `interrupt()` và nhận quyết định hợp lệ.
  - [ ] Nhánh `REJECT` không làm hỏng chuỗi `tool_call_id` của OpenAI API và Agent phản hồi lịch sự theo hướng dẫn mới của người dùng.
  - [ ] Vượt qua bài test tắt-bật lại Graph/Connection Pool giữa lúc đang bị `interrupt` trên Neon Postgres.

---

### TASK CARD `B3-T08`

- **Task ID**: `B3-T08`
- **Task Name**: Đóng Gói FastAPI Endpoints `Personal Workforce v0.3`, Deterministic Test Suite & ADR Đối Chiếu Pure Python vs. LangGraph
- **Priority**: `P0` *(Bắt buộc cho REST API + `pytest` + ADR; phần SSE Streaming tiến độ từng node là `P2` mở rộng nếu dư giờ)*
- **Estimated Time**: **Tổng ~9.5 giờ** *(Cuối Tuần 13 — Chốt nghiệm thu Gate M3)*
  - *Ban ngày (09:30–18:00 tại công ty)*: `2.5 giờ` (3 phiên × 45–50p thiết kế RESTful API contract cho lifecycle của Agent Run, thiết kế cấu trúc ADR 002 so sánh thực chứng Pure Python vs LangGraph và tự ôn bộ câu hỏi phỏng vấn Board 03).
  - *Buổi tối (21:15–23:00 tại nhà) & Cuối tuần*: `7.0 giờ` (2 buổi tối × 1.75h + 3.5h cuối tuần gõ tay FastAPI routers, đồng bộ bảng `agent_runs` nghiệp vụ với `PostgresSaver`, chạy full regression test suite >= 15 tests và hoàn thiện tài liệu `v0.3`).
- **Description**:
  Một đồ thị LangGraph chỉ chạy trong script terminal chưa phải là một sản phẩm phần mềm hoàn chỉnh. Ở Task chốt hạ của Board 03, bạn tích hợp `Personal Work Agent` vào ứng dụng **FastAPI `Personal Workforce v0.3`** (kế thừa và giữ tương thích ngược hoàn toàn với các endpoints `v0.1` và `v0.2`), quản lý vòng đời `AsyncConnectionPool` sạch sẽ qua `lifespan` của FastAPI, phơi bày bộ API điều khiển và giám sát phiên chạy của Agent (khởi chạy, kiểm tra trạng thái/checkpoint, phê duyệt HITL, xem lịch sử bước và chi phí token), chạy bộ kiểm thử tự động toàn diện và đúc kết bài học xương máu vào tài liệu **ADR-002** để dùng làm vũ khí phỏng vấn.
- **Learning Objective**:
  - Tích hợp an toàn `CompiledStateGraph` và `AsyncPostgresSaver` vào vòng đời bất đồng bộ (`asynccontextmanager lifespan`) của FastAPI mà không rò rỉ DB connections.
  - Thiết kế chuẩn HTTP Status Codes & Response Schemas cho hệ thống Agent bất định (phân biệt rõ khi Agent hoàn thành ngay `200 OK [status=COMPLETED]` vs khi Agent tạm dừng chờ con người duyệt `200/202 [status=WAITING_APPROVAL, pending_approval=...]`, hoặc xử lý `409 Conflict` khi người dùng gọi `/resume` trên một `thread_id` không hề đang ở trạng thái chờ duyệt!).
  - Hệ thống hóa toàn bộ sự khác biệt kỹ thuật giữa tự viết vòng lặp và dùng LangGraph bằng số liệu và trải nghiệm code thực tế của chính bạn.
- **Prerequisites**:
  - Hoàn thành `B3-T01` → `B3-T07`.
- **Detailed Instructions**:
  1. **Bước 1 (Ban ngày — Thiết kế Hợp đồng REST API `v0.3`)**:
     - Thiết kế 5 endpoints chuẩn trong `app/api/v1/endpoints/agent_runs.py` (bảo vệ bằng lớp API Key / Workspace Auth đã xây từ `v0.1`):
       1. `POST /api/v1/agent/runs`: Nhận `user_goal`, `workspace_id`, `thread_id` (tùy chọn — tự sinh UUID nếu chưa có), `max_steps` (trần tối đa `<= 10`), `engine` (`"langgraph"` mặc định, hỗ trợ `"pure_python"` cho chế độ benchmark học thuật!). Trả về `AgentRunResponse` (gồm `run_id`, `thread_id`, `status`, `plan`, `final_answer`, `pending_approval`, `metrics: {steps, prompt_tokens, completion_tokens, cost_usd, latency_ms}`).
       2. `GET /api/v1/agent/runs/{thread_id}`: Đọc trạng thái hiện tại của phiên chạy (kết hợp metadata từ bảng `agent_runs` và `graph.aget_state(config)`).
       3. `POST /api/v1/agent/runs/{thread_id}/resume`: Nhận `HumanApprovalDecision` (`APPROVE` / `EDIT` / `REJECT`). Kiểm tra nếu thread không có pending interrupt thì trả `409 Conflict` rõ ràng; nếu hợp lệ thì gọi `Command(resume=...)` và cập nhật kết quả cuối vào `agent_runs`.
       4. `GET /api/v1/agent/runs/{thread_id}/steps`: Trả về lịch sử từng bước suy luận, tool đã gọi, độ trễ và trạng thái lỗi để hiển thị minh bạch cho người dùng kiểm tra.
       5. *(Tùy chọn `P2` nếu học mức 15–18h/tuần)* `POST /api/v1/agent/runs/stream`: Stream sự kiện SSE (`text/event-stream`) theo từng node hoàn thành (`graph.astream(..., stream_mode="updates")`) để giao diện hiện thời gian thực *"Đang lập kế hoạch... → Đang tra cứu SOP... → Chờ bạn phê duyệt..."*.
  2. **Bước 2 (Buổi tối — Gõ tay FastAPI Integration, Error Mapping & Tag `v0.3.0`)**:
     - Gắn `AsyncConnectionPool` và `AsyncPostgresSaver` vào `lifespan(app: FastAPI)` trong `app/main.py`.
     - Viết integration tests với `httpx.AsyncClient` (`ASGITransport(app=app)`) kiểm thử trọn luồng qua HTTP API:
       - `POST /runs` (gặp tool nhạy cảm → nhận `status="WAITING_APPROVAL"`) → gọi nhầm `/resume` với payload sai schema (`422`) → gọi `/resume` chuẩn (`APPROVE`) → nhận `status="COMPLETED"` → gọi `/resume` thêm lần nữa trên thread đã xong → nhận `409 Conflict`!
  3. **Bước 3 (Cuối tuần — Viết `docs/adr/002-pure-python-vs-langgraph-retrospective.md` & Nghiệm thu tổng thể)**:
     - Đặt 2 module `app/agents/pure_python/` và `app/agents/langgraph_v03/` cạnh nhau trên màn hình, viết báo cáo kỹ thuật đối chiếu trung thực trên 6 khía cạnh: *(1) Số dòng code hạ tầng phải tự bảo trì; (2) Độ dễ khi cắm thêm node mới (`reviewer`, `approval_gate`); (3) Cơ chế Persistence & Time-travel; (4) Khả năng Debug khi có lỗi (ưu/nhược điểm của traceback vòng `while` phẳng so với traceback qua lớp gọi Graph); (5) Hiệu năng & bộ nhớ trên máy RAM <= 8GB; (6) Khi nào trong dự án thực tế bạn vẫn chọn viết Pure Python 100 dòng thay vì kéo LangGraph vào*.
     - Cập nhật `README.md` phần `v0.3 Release Notes` và gắn Git tag `v0.3.0` sau khi vượt toàn bộ Checklist Mục 11 & 12.
- **Recommended Resources**:
  - FastAPI Official Docs — *Lifespan Events* (`asynccontextmanager` quản lý connection pool dùng chung — 20 phút).
  - LangGraph Official Docs — *Streaming (`astream` với `stream_mode="updates"`)* *(Chỉ đọc 25 phút nếu làm mục `P2`)* .
- **Practical Exercise**:
  - Thực hiện một buổi **End-to-End Live Run** giả lập ca trực thật của bạn: gửi HTTP request yêu cầu `Personal Work Agent v0.3` đọc kho SOP vận hành + phân tích 8 tasks thật đang nằm trong Neon Postgres + đề xuất chuyển trạng thái 3 tasks rủi ro cao + chờ bạn gọi endpoint `/resume` duyệt `EDIT` (chỉ duyệt 2 tasks) + kiểm tra báo cáo tổng kết cuối cùng kèm trích dẫn SOP và tổng chi phí USD của cả phiên chạy (`< $0.01`).
  - **🔥 Twist Challenge (15 phút — Chống Race Condition Đúp Chuột)**: Giả lập người dùng lỡ bấm đúp nút "Approve" gửi 2 HTTP requests `POST /api/v1/agent/runs/{thread_id}/resume` đồng thời cách nhau 50ms cho cùng 1 `thread_id`! Hãy thêm khóa bảo vệ (ví dụ: atomic `UPDATE agent_runs SET status='RUNNING' WHERE thread_id=:tid AND status='WAITING_APPROVAL' RETURNING id` hoặc Postgres advisory lock theo `thread_id`) để đảm bảo request thứ nhất chạy resume, còn request thứ hai bị từ chối ngay với `409 Conflict` thay vì thực thi tool nhạy cảm 2 lần!
  - **🎯 Câu hỏi Reverse Grill**: *"Nhìn lại cả 2 phiên bản bạn vừa tự tay gõ trong 5 tuần qua (`pure_python` và `langgraph_v03`), nếu ngày mai đi phỏng vấn Tech Lead hỏi: 'LangGraph thực chất đã làm hộ em những việc khó nào mà lúc tự code bằng vòng lặp `while` Python thuần em thấy đau đớn nhất, và ngược lại LangGraph có nhược điểm/chi phí đánh đổi gì không?', em sẽ trả lời thế nào trong 2 phút?"*
- **Expected Output**:
  - Hệ thống API `Personal Workforce v0.3` chạy hoàn chỉnh, tương thích ngược với toàn bộ test của `v0.1` và `v0.2`.
  - Bộ test tổng hợp `>= 15` bài `pytest` mới cho riêng Board 03 (tất cả `PASSED`).
  - Tài liệu `docs/adr/002-pure-python-vs-langgraph-retrospective.md` + `README.md` cập nhật kiến trúc `v0.3`.
- **Acceptance Criteria**:
  - [ ] Toàn bộ test suite tích lũy (`v0.1` + `v0.2` + `v0.3`) chạy xanh 100% qua lệnh `uv run pytest`.
  - [ ] Chặn đứng thành công lỗi bấm đúp đồng thời vào `/resume` (`409 Conflict`) và đo RAM tiến trình Uvicorn `< 250MB`.
  - [ ] Tài liệu `ADR-002` được viết từ trải nghiệm thật có dẫn chiếu thẳng đến tên file/dòng code trong repo của bạn (không chép văn mẫu chung chung).

---

## 8. Recommended Technologies

> **Nguyên tắc kỷ luật công nghệ Board 03**: Giữ nguyên nền tảng `uv` + `FastAPI` + `Pydantic v2` + `Neon Serverless PostgreSQL` từ Board 01–02. **Chỉ đưa thêm đúng 1 Agent Framework duy nhất là `LangGraph` (`v1.2+`)** ở Tuần 11 sau khi đã hoàn tất bản Pure Python ở Tuần 9–10.

| Tầng kỹ thuật | Công nghệ sử dụng ở Board 03 | Phiên bản khuyến nghị | Mức ngốn RAM cục bộ (`RAM <= 8GB`) | Lý do lựa chọn & Trade-off kỹ thuật | Công nghệ CẤM cài / Hoãn ở Board 03 |
|---|---|---|---|---|---|
| **Runtime & Package Manager** | **Python** + **`uv`** | Python `3.12+`, `uv >= 0.6` | `~40–60 MB` (base) | Tốc độ cài package cực nhanh, quản lý `uv.lock` tất định, không rò rỉ bộ nhớ nền. | Conda / Anaconda (ngốn RAM & ổ cứng). |
| **Stage 1 Agent Engine (Tuần 9–10)** | **Pure Python** (`asyncio` + `pydantic` + `openai` SDK) | Chuẩn stdlib + SDK sẵn từ `v0.2` | `+0 MB` thêm | Buộc tự tay xử lý vòng lặp trạng thái, `tool_call_id` matching, error feedback và step checkpointing để nắm trọn bản chất 10 năm không lỗi thời. | Mọi thư viện bọc sẵn vòng lặp Agent ở Tuần 9–10. |
| **Stage 2 Agent Framework (Tuần 11–13)** | **`LangGraph`** (`langgraph`) | `>= 1.2` *(v1.x LTS line)* | `~35–50 MB` | Mô hình `StateGraph` tường minh gần gũi với FSM trong Unity; `interrupt()` HITL và `PostgresSaver` đạt độ chín Production cao nhất hiện nay; từ khóa tuyển dụng số 1. *Trade-off*: Verbose hơn các SDK cấp cao ở bài toán 1 bước, nhưng vượt trội khi có vòng lặp phản biện & HITL. | **CrewAI / AutoGen / OpenAI Agents SDK / LlamaIndex Workflows** (Tuyệt đối không học song song 2 framework gây loạn khái niệm!). |
| **Persistence & Long-term Store** | **`langgraph-checkpoint-postgres`** + **`psycopg[binary,pool]`** trên **Neon Serverless PostgreSQL** | `langgraph-checkpoint-postgres >= 2.0`, `psycopg >= 3.2` | `~15–25 MB` (pool `max_size=4`) | **Giải phóng 100% gánh nặng chạy DB container trên máy 8GB RAM**. Lưu cả dữ liệu nghiệp vụ (`tasks`), Vector RAG (`pgvector`), lẫn Agent Checkpoints (`checkpoints`) trên cùng 1 Neon Cloud miễn phí. | Tự bật cụm Docker Postgres + Redis + MongoDB chạy ngầm hàng ngày trên máy cá nhân. |
| **LLM Provider** | **OpenAI API** (`gpt-4.1-mini` / `gpt-4o-mini`) *(qua lớp `LLMClient` mỏng)* | `openai >= 1.60` | `0 MB` (Cloud API) | Độ ổn định Structured Outputs & Parallel Tool Calling cực cao, giá rất rẻ (`~$0.15–$0.40 / 1M input tokens` → cả 5 tuần học Board 03 chỉ tốn `~$2–$4`). | Chạy Local LLM (`Ollama` Llama-3 8B / Qwen 7B) trên máy `RAM <= 8GB` — vừa đơ cứng máy vừa gọi Tool JSON sai liên tục! |
| **API & Testing** | **FastAPI** + **`pytest`** + **`pytest-asyncio`** + **`httpx`** | `fastapi >= 0.115`, `pytest >= 8.x` | `~50–70 MB` khi chạy server/test | Kiểm thử toàn bộ nhánh đồ thị Agent với `FakeScriptedLLM` trong vài giây không tốn tiền token, đảm bảo chất lượng kỹ thuật chuẩn công ty Product. | Chỉ test bằng mắt qua Swagger UI / `print()` mà không có automated test. |

> **Tổng RAM tiêu thụ thực tế khi mở VS Code (tắt extension rác/Copilot) + chạy `uv run uvicorn` hoặc `uv run pytest`:** Toàn bộ tiến trình Python của dự án luôn giữ ở ngưỡng **`140 MB – 220 MB RAM`** (`< 250 MB`), máy `RAM <= 8GB` chạy mượt mà cả buổi tối không giật lag!

---

## 9. Learning Resources (Chuẩn 6 Trường + Guided Reading Pointer 30–45 Phút Ban Ngày)

> **Hướng dẫn học tài liệu tiếng Anh cho khung giờ trống `09:30 – 18:00` tại công ty:**
> - Bạn **KHÔNG** đọc tràn lan từ đầu đến cuối trang docs. Mỗi buổi trưa hoặc khoảng nghỉ 35–45 phút giữa giờ làm, chỉ mở đúng 1 đường link theo cột **Phần cần đọc (Guided Pointer)** dưới đây, gạch chân các thuật ngữ tiếng Anh cốt lõi và vẽ lại luồng thành 5–7 gạch đầu dòng tiếng Việt vào sổ tay trước khi tối về gõ code.

### Tài liệu 1 — Kinh thánh Tư duy Thiết kế Hệ thống Agent Thực chiến
- **1. Tên**: *Building Effective Agents* — Anthropic Engineering Research (Erik Schluntz & Barry Zhang)
- **2. URL chính thức**: `https://www.anthropic.com/research/building-effective-agents`
- **3. Chủ đề**: Ranh giới `Deterministic Workflow` vs. `Autonomous Agent`, 5 mẫu thiết kế nền tảng và nghệ thuật thiết kế giao diện công cụ (`Agent-Computer Interface - ACI`).
- **4. Phần cần đọc (Guided Pointer — Chia làm 2 phiên × 35 phút ban ngày ở Tuần 09)**:
  - *Phiên 1 (35p — cho `B3-T01`)*: Đọc mục **"What are agents?"**, **"When (and when not) to use agents"** và 3 mẫu đầu của **"Workflows"** (*Prompt chaining, Routing, Parallelization*). **Từ khóa neo**: `deterministic path`, `dynamically directs its own processes`, `latency and cost trade-off`.
  - *Phiên 2 (35p — cho `B3-T03`)*: Đọc 2 mẫu cuối của **"Workflows"** (*Orchestrator-workers, Evaluator-optimizer*), mục **"Agents"** và đặc biệt là **"Appendix 2: Prompt Engineering your Tools"** (cách viết mô tả Tool như thiết kế Poka-yoke chống bấm nhầm!). *Bỏ qua*: Phần Appendix 1 về Customer Support / Coding agents sâu (để dành đọc lại ở Board 04).
- **5. Mức độ ưu tiên**: **`P0` (Bắt buộc số 1 — Đọc kỹ nhất trong cả Board 03)**
- **6. Kết quả mong đợi sau khi học**: Trả lời đanh thép được câu hỏi phỏng vấn *"Khi nào em từ chối xây dựng Agent cho sếp/khách hàng?"*, hoàn thành ma trận quyết định `ADR-001` và viết được docstring + schema của `ToolRegistry` khiến LLM chọn đúng tool ngay từ lần đầu.

---

### Tài liệu 2 — Giao thức Vòng lặp Tool Calling & Strict Schemas Cấp Thấp
- **1. Tên**: *OpenAI Platform Documentation — Function Calling (Tool Calling) & Structured Outputs*
- **2. URL chính thức**: `https://platform.openai.com/docs/guides/function-calling` *(kết hợp đối chiếu nhanh `https://platform.openai.com/docs/guides/structured-outputs`)*
- **3. Chủ đề**: Cơ chế trao đổi gói tin `tool_calls` ↔ `tool_call_id` qua nhiều bước, `strict: true` JSON Schema, Parallel Function Calling và xử lý edge cases.
- **4. Phần cần đọc (Guided Pointer — 1 phiên × 40 phút ban ngày ở Tuần 09)**:
  - Tập trung đọc mục **"The function calling flow"** (4 bước khép kín), **"Handling function calls"** (cách lặp qua mảng `tool_calls` và nối kết quả trả lại vào mảng lịch sử), **"Parallel function calling"** và **"Best practices for defining functions"**.
  - *Bỏ qua không đọc lúc này*: Các phần về Built-in Hosted Web Search / File Search độc quyền của Responses API hoặc Realtime Audio API (vì mục tiêu của bạn là tự nắm cơ chế vòng lặp chuẩn dùng được cho mọi LLM provider!).
- **5. Mức độ ưu tiên**: **`P0` (Bắt buộc trước khi gõ `B3-T02`)**
- **6. Kết quả mong đợi sau khi học**: Tự tay code được bộ điều phối `PurePythonAgentRunner` không bao giờ dính lỗi lệch cặp `tool_call_id`, xử lý mượt khi LLM gọi song song 2–3 tools trong một lượt và ép chặt đầu ra `ExecutionPlan` bằng Structured Output.

---

### Tài liệu 3 — Nền tảng Kiến trúc Đồ thị Trạng thái `LangGraph` (`StateGraph`)
- **1. Tên**: *LangGraph Python Official Documentation — Overview & Graph API*
- **2. URL chính thức**: `https://docs.langchain.com/oss/python/langgraph/graph-api` *(xem tổng quan 10 phút trước tại `https://docs.langchain.com/oss/python/langgraph/overview`)*
- **3. Chủ đề**: `StateGraph`, `State` (`TypedDict` / Pydantic), `Reducers` (`Annotated`, `add_messages`), `Nodes`, `Normal Edges`, `Conditional Edges`, và đối tượng `Command`.
- **4. Phần cần đọc (Guided Pointer — 2 phiên × 40 phút ban ngày đầu Tuần 11)**:
  - *Phiên 1 (40p)*: Đọc các mục **"Graphs"**, **"State"** (chú ý cực kỹ tiểu mục **"Schema"** và **"Reducers"** — hiểu tại sao mặc định là *override* còn có `Annotated` mới là *append/merge*) và **"Nodes"** (cách nhận `state` và `config: RunnableConfig`).
  - *Phiên 2 (40p)*: Đọc mục **"Edges"** (*Normal Edges, Conditional Edges, Entry Point*) và mục **"Command"** (cách gộp cả cập nhật state lẫn điều hướng trong 1 lệnh khi cần).
  - *Bỏ qua ở Board 03*: Mục `Send` API (Map-Reduce dynamic fan-out) và `Subgraphs` phức tạp — hai phần này để dành nguyên cho **Board 04 (Multi-Agent)** để tránh quá tải!
- **5. Mức độ ưu tiên**: **`P0` (Bắt buộc trước khi gõ `B3-T04`)**
- **6. Kết quả mong đợi sau khi học**: Ánh xạ thành công 100% vòng lặp Python thuần sang `StateGraph` sạch sẽ, viết đúng custom reducer và xuất được sơ đồ Mermaid kiểm chứng luồng điều hướng.

---

### Tài liệu 4 — Lưu Trữ Trạng Thái Bền Vững (`Persistence` & `PostgresSaver`)
- **1. Tên**: *LangGraph Python Official Documentation — Persistence & `langgraph-checkpoint-postgres`*
- **2. URL chính thức**: `https://docs.langchain.com/oss/python/langgraph/persistence` *(và tài liệu cấu hình driver Postgres tại `https://pypi.org/project/langgraph-checkpoint-postgres/`)*
- **3. Chủ đề**: `Threads`, `Checkpoints` (Super-step snapshots), `get_state` / `get_state_history`, Time-travel replay và kết nối `AsyncPostgresSaver` với PostgreSQL.
- **4. Phần cần đọc (Guided Pointer — 1 phiên × 45 phút ban ngày cuối Tuần 11)**:
  - Trong trang *Persistence*: Đọc mục **"Threads"**, **"Checkpoints"**, **"Get state"**, **"Get state history"** (30 phút). *Bỏ qua*: Phần mã hóa tùy chỉnh nâng cao (`Encryption` / custom serializer sâu).
  - Trong trang `langgraph-checkpoint-postgres` (15 phút): Đọc thẳng mục **"Usage"** và **"Async usage with connection pool"** — gạch chân 3 dòng cấu hình bắt buộc: `autocommit=True`, `row_factory=dict_row` (nếu dùng trực tiếp) và gọi `await checkpointer.setup()` lần đầu.
- **5. Mức độ ưu tiên**: **`P0` (Bắt buộc cho `B3-T05`)**
- **6. Kết quả mong đợi sau khi học**: Chạy mượt `AsyncPostgresSaver` trên Neon Serverless Postgres với `< 250MB RAM`, truy vấn được lịch sử từng bước của bất kỳ `thread_id` nào và khôi phục nguyên trạng phiên làm việc sau khi tắt server.

---

### Tài liệu 5 — Cổng Kiểm Duyệt Con Người (`Interrupts` / `Human-in-the-Loop`)
- **1. Tên**: *LangGraph Python Official Documentation — Interrupts (Human-in-the-loop)*
- **2. URL chính thức**: `https://docs.langchain.com/oss/python/langgraph/interrupts`
- **3. Chủ đề**: Hàm `interrupt()`, đối tượng `Command(resume=...)`, các mẫu thiết kế *Approve or Reject*, *Review & Edit Tool Calls*, và quy tắc an toàn chống lặp side-effect khi node chạy lại.
- **4. Phần cần đọc (Guided Pointer — 1 phiên × 45 phút ban ngày đầu Tuần 13)**:
  - Đọc trọn 3 mục trọng tâm: **"Pause using `interrupt`"** + **"Resume using `Command`"** (15 phút), **"Common patterns: Approve or reject & Review and edit state/tool calls"** (15 phút), và **đọc thật chậm mục "Rules of interrupts / Requirements"** (15 phút — hiểu rõ quy tắc không bọc `interrupt()` trong `try...except Exception:` trần trụi vì `interrupt()` hoạt động bằng cách ném một ngoại lệ điều khiển đặc biệt `GraphInterrupt` bên dưới!).
- **5. Mức độ ưu tiên**: **`P0` (Bắt buộc cho `B3-T07`)**
- **6. Kết quả mong đợi sau khi học**: Thiết kế đúng `approval_gate_node` hỗ trợ `APPROVE / EDIT / REJECT` không bao giờ nuốt nhầm `GraphInterrupt` trong khối `try/except` và không gây chạy đúp side-effect khi resume.

---

### Tài liệu 6 — Kiến Trúc Bộ Nhớ Ngắn Hạn & Dài Hạn Cho Agent
- **1. Tên**: *LangGraph Python Official Documentation — Memory (Short-term & Long-term)*
- **2. URL chính thức**: `https://docs.langchain.com/oss/python/langgraph/memory`
- **3. Chủ đề**: Quản trị Short-term memory (trimming, summarizing messages để bảo vệ Context Window) và Long-term cross-thread memory (`Store`, namespaces, semantic/episodic/procedural facts).
- **4. Phần cần đọc (Guided Pointer — 1 phiên × 40 phút ban ngày ở Tuần 12)**:
  - Đọc mục **"Short-term memory -> Manage long conversation history (Trim / Summarize messages)"** (20 phút — dùng cho `B3-T05`) và mục **"Long-term memory -> Store overview & Namespaces"** (20 phút — dùng cho `B3-T06`). *Bỏ qua*: Các tích hợp dịch vụ lưu trữ trả phí của bên thứ ba.
- **5. Mức độ ưu tiên**: **`P1` (Quan trọng cho `B3-T05` & `B3-T06`)**
- **6. Kết quả mong đợi sau khi học**: Giữ kích thước prompt ổn định khi Agent chạy nhiều bước liên tiếp và xây dựng được kho ghi nhớ quy ước theo `workspace_id` xuyên qua các phiên hội thoại.

---

### Tài liệu 7 — Quản Lý Kết Nối Pool & Streaming Trên FastAPI
- **1. Tên**: *FastAPI Lifespan Events & LangGraph Streaming Guide*
- **2. URL chính thức**: `https://fastapi.tiangolo.com/advanced/events/` và `https://docs.langchain.com/oss/python/langgraph/streaming`
- **3. Chủ đề**: Khởi tạo/đóng `AsyncConnectionPool` an toàn trong FastAPI `lifespan` (`P0`) và phát luồng tiến độ `stream_mode="updates"` qua SSE (`P2`).
- **4. Phần cần đọc (Guided Pointer — 1 phiên × 30 phút ban ngày giữa Tuần 13)**:
  - Đọc trang *FastAPI Lifespan* (10 phút — chỉ cần xem ví dụ `@asynccontextmanager async def lifespan(app: FastAPI):`).
  - Đọc trang *LangGraph Streaming* mục **"Stream graph state (`updates`)"** (20 phút — chỉ bắt buộc nếu bạn đang học theo chế độ `15–18h/tuần` và muốn làm thêm endpoint SSE `P2`).
- **5. Mức độ ưu tiên**: **`P1` (Lifespan) / `P2` (SSE Streaming)**
- **6. Kết quả mong đợi sau khi học**: Đóng gói `Personal Workforce v0.3` thành dịch vụ Web API chạy ổn định, không rò rỉ kết nối tới Neon Postgres.

---

## 10. Deliverables (`Personal Workforce v0.3 – Personal Work Agent`)

Khi kết thúc Tuần 13, repository dự án chính `personal-workforce` của bạn phải đạt trạng thái release **`v0.3.0`** với đầy đủ 5 nhóm hiện vật bàn giao (Deliverables) cụ thể sau:

### 10.1. Cấu Trúc Mã Nguồn Tiến Hóa Chuẩn Mực (`v0.2 → v0.3`)
```text
personal-workforce/
├── app/
│   ├── main.py                              # Lifespan quản lý Neon AsyncConnectionPool & Checkpointer
│   ├── api/v1/endpoints/
│   │   ├── tasks.py                         # Kế thừa từ v0.1
│   │   ├── knowledge.py                     # Kế thừa RAG pgvector từ v0.2
│   │   └── agent_runs.py                    # [MỚI v0.3] POST /runs, GET /runs/{id}, POST /runs/{id}/resume, GET /steps
│   ├── workflows/
│   │   └── sop_intake_workflow.py           # [MỚI v0.3 - B3-T01] Deterministic Workflow chuẩn để xử lý tác vụ cố định
│   ├── agents/
│   │   ├── tool_registry.py                 # [MỚI v0.3 - B3-T01] ACI ToolSpec + RiskLevel (READ_ONLY vs SENSITIVE)
│   │   ├── schemas/
│   │   │   ├── planning.py                  # [MỚI v0.3 - B3-T03] ExecutionPlan, PlanItem, ReflectionVerdict
│   │   │   └── hitl.py                      # [MỚI v0.3 - B3-T07] ApprovalInterruptPayload, HumanApprovalDecision
│   │   ├── pure_python/                     # [MỚI v0.3 - B3-T02..T03] Động cơ Agent Python thuần 0% Framework
│   │   │   ├── state.py
│   │   │   ├── runner.py
│   │   │   ├── planner.py
│   │   │   ├── reflector.py
│   │   │   └── repository.py
│   │   └── langgraph_v03/                   # [MỚI v0.3 - B3-T04..T07] Động cơ LangGraph v1.2+ Production
│   │       ├── state.py                     # WorkAgentState + Typed Reducers
│   │       ├── nodes.py                     # router, planner, executor, approval_gate, tool_exec, synthesizer, reviewer
│   │       ├── graph.py                     # StateGraph builder & compiler
│   │       ├── checkpointer.py              # Neon Serverless AsyncPostgresSaver (<250MB RAM)
│   │       ├── context_budget.py            # Trimming/compacting old ToolMessages an toàn
│   │       └── memory_store.py              # Cross-thread Workspace Preferences trên Neon
├── migrations/versions/
│   └── xxxx_add_v03_agent_runs_steps_and_memories.py
├── docs/
│   ├── adr/
│   │   ├── 001-workflow-vs-agent-boundary.md
│   │   └── 002-pure-python-vs-langgraph-retrospective.md
│   └── diagrams/
│       ├── langgraph-v03-base.mmd
│       └── langgraph-v03-full-hitl.mmd
└── tests/
    ├── test_workflow_and_registry.py
    └── agents/
        ├── fakes.py                         # FakeScriptedLLM cho kiểm thử tất định 0 đồng
        ├── test_pure_python_loop.py
        ├── test_planning_and_reflection.py
        ├── test_langgraph_state_and_routing.py
        ├── test_postgres_persistence_and_trimming.py
        ├── test_long_term_memory_and_reviewer.py
        ├── test_human_in_the_loop.py
        └── test_agent_api_v03.py
```

### 10.2. Hệ Thống Cơ Sở Dữ Liệu Trên Neon Serverless PostgreSQL
- Các bảng nghiệp vụ & RAG từ `v0.1`–`v0.2` (`workspaces`, `tasks`, `documents`, `document_chunks`) giữ nguyên vẹn.
- Bổ sung bảng theo dõi và kiểm toán cấp ứng dụng: `agent_runs`, `agent_steps`, `workspace_memories` (quản lý qua Alembic).
- Bổ sung nhóm bảng hệ thống của `AsyncPostgresSaver` (`checkpoints`, `checkpoint_blobs`, `checkpoint_writes`, `checkpoint_migrations`).

### 10.3. Bộ Kiểm Thử Tất Định (`>= 15` Bài `pytest` Mới Riêng Cho Board 03)
- Bao phủ cả `PurePythonAgentRunner`, `LangGraph StateGraph`, `ContextBudgetManager`, `HITL interrupt/resume` và các HTTP endpoints FastAPI (bao gồm race-condition guard `409 Conflict`).

### 10.4. Hai Hồ Sơ Quyết Định Kiến Trúc (`ADR-001` & `ADR-002`) + Sơ Đồ Đồ Thị Mermaid
- Là tài liệu kỹ thuật bằng tiếng Việt chuẩn mực (giữ nguyên thuật ngữ chuyên ngành tiếng Anh) đóng vai trò "phao cứu sinh tư duy" khi ôn phỏng vấn ở tháng thứ 6.

---

## 11. Acceptance Criteria (Tiêu Chuẩn Nghiệm Thu Cứng — Cổng `Gate M3`)

Bạn chỉ được phép đóng Board 03 và mở khóa Board 04 khi **đạt 100% cả 7 tiêu chí định lượng** dưới đây:

1. **Nghiệm thu Phân luồng Thông minh (`Hybrid Workflow vs. Agent Routing`)**:
   - Gửi yêu cầu cố định/đơn giản → `triage_router_node` định tuyến vào `fast_workflow_node`, hoàn thành trong `<= 2` lần gọi LLM mà không kích hoạt vòng lặp lập kế hoạch nặng nề.
   - Gửi yêu cầu phức tạp đa bước (cần tra cứu chéo cả SOP RAG và bảng `tasks` rồi tổng hợp hành động) → định tuyến vào `agent_loop`, sinh `ExecutionPlan` hợp lệ (`2–6` mục) và thực thi tuần tự/động đến đích.
2. **Nghiệm thu Độ an toàn Vòng lặp & Ngân sách (`Loop & Cost Safety`)**:
   - Khi ép `max_steps = 3` hoặc `max_cost_usd = 0.005` trên một tác vụ dài, cả hai động cơ (`pure_python` và `langgraph_v03`) đều dừng đúng trần, không vượt quá dù chỉ 1 vòng lặp thực thi tool, lưu đúng `stop_reason` và trả về bản tóm tắt kết quả từng phần lịch sự.
   - Khi 1 tool ném lỗi validation hoặc timeout, hệ thống không trả HTTP `500`, mà ghi nhận lỗi vào step history và tự phục hồi hoặc báo cáo nguyên nhân rõ ràng.
3. **Nghiệm thu Persistence & Human-in-the-Loop Sống Sót Qua Khởi Động Lại (`Durable HITL Gate`)**:
   - Yêu cầu Agent thực hiện thao tác thay đổi dữ liệu nhạy cảm (`bulk_change_task_status` hoặc `delete_task`) → API trả về `status = "WAITING_APPROVAL"` kèm `pending_approval` preview rõ dữ liệu sắp bị sửa; kiểm tra DB xác nhận dữ liệu **chưa hề thay đổi**.
   - **Tắt hẳn tiến trình Uvicorn (`Ctrl+C`)**, chờ 10 giây, bật lại Uvicorn → gọi `POST /api/v1/agent/runs/{thread_id}/resume` với quyết định `EDIT` (chỉnh lại danh sách ID cho phép sửa) → Agent khôi phục đúng từ Neon Postgres, chỉ cập nhật đúng các bản ghi đã chỉnh sửa và trả về `status = "COMPLETED"`.
   - Gọi tiếp `/resume` lần thứ hai trên cùng `thread_id` đã xong → nhận ngay `409 Conflict` (0 thực thi trùng lặp).
4. **Nghiệm thu Kiểm soát Ngữ cảnh & Trí nhớ (`Context & Memory Hygiene`)**:
   - Trong phiên chạy `>= 6` bước gọi tool trả về văn bản RAG dài, `ContextBudgetManager` nén các `ToolMessage` cũ giúp prompt gửi lên LLM ở bước thứ 6 nhỏ hơn ít nhất `35%` so với cộng dồn thô và không sinh lỗi `400` lệch `tool_call_id`.
   - Quy ước lưu vào `workspace_memories` ở `thread_1` có hiệu lực ở `thread_2` cùng `workspace_id`, và hoàn toàn vô hình với `workspace_id` khác.
5. **Nghiệm thu Ràng buộc Phần cứng (`RAM <= 8GB Constraint`)**:
   - Mức tiêu thụ RAM (Working Set / RSS) của tiến trình Python khi chạy server Uvicorn và xử lý request Agent với Neon Serverless Postgres luôn đạt **`< 250 MB`**.
6. **Nghiệm thu Kiểm thử Tự động (`Automated Test Gate`)**:
   - Lệnh `uv run pytest` thực thi toàn bộ test của `v0.1 + v0.2 + v0.3` xanh 100%, trong đó riêng cụm test đơn vị của Board 03 dùng `FakeScriptedLLM` có `>= 15` test cases chạy hoàn tất trong `< 10 giây`.
7. **Nghiệm thu Vấn đáp Ngược (`Mentor Reverse Grill Gate`)**:
   - Bạn tự giải thích trôi chảy (không cần mở AI hỏi hộ) từng dòng code trong `runner.py` (Pure Python) và `nodes.py` / `graph.py` (LangGraph), trả lời chính xác 5 câu hỏi xoáy về Reducer, `tool_call_id`, `interrupt()` replay behavior, Idempotency và 6 thuật ngữ kỹ thuật (`Tool`, `Agent`, `Framework`, `Orchestrator`, `Harness`, `Runtime Environment`).

---

## 12. Definition of Done (DoD)

Một Task Card hoặc toàn bộ Board 03 chỉ được đánh dấu **`[x] DONE`** trong `04-IMMEDIATE-ACTION-AND-PROGRESS-TRACKER.md` khi thỏa mãn trọn vẹn danh sách kiểm tra sau:

- [ ] **Kỷ luật 100% Tự Gõ Tay**: Không có bất kỳ đoạn code nào trong `app/workflows/` và `app/agents/` được sinh tự động bởi Copilot/AI Coding Agent (bạn hiểu rõ lý do tồn tại của từng biến và từng khối `try/except`).
- [ ] **Type Safety & Validation**: Toàn bộ hàm Python mới có đầy đủ Type Hints (`Python 3.12+` syntax: `list[str]`, `dict[str, Any]`, `X | None`); mọi biên dữ liệu vào/ra với LLM, Tool và HTTP API đều đi qua `Pydantic v2` models.
- [ ] **Database Migration Sạch**: Có file Alembic migration tiến (`upgrade`) và lùi (`downgrade`) hoạt động trơn tru trên Neon Postgres; tuyệt đối không tạo bảng thủ công bằng tay trên giao diện web Neon mà không có trong code migration.
- [ ] **Bảo mật Cấu hình**: `OPENAI_API_KEY` và `NEON_DATABASE_URL` đọc qua `pydantic-settings` từ `.env` (đã nằm trong `.gitignore`); kiểm tra `git log -p` xác nhận `0` ký tự secret nào bị lọt lên Git.
- [ ] **Kiểm thử & Không Phá Vỡ Cũ**: Đã chạy `uv run pytest` xanh toàn bộ từ Board 01 đến Board 03 trước khi gộp nhánh.
- [ ] **Tài liệu & Truy vết Học tập**: Đã hoàn tất `ADR-001`, `ADR-002`, xuất 2 file Mermaid đồ thị, gắn Git tag `v0.3.0`, cập nhật Competency Matrix (nhóm *Agent Engineering* từ Level 1 lên Level 3) và dọn sạch các ý tưởng ngoài luồng phát sinh trong 5 tuần qua vào `IDEA-PARKING-LOT.md`.

---

## 13. Common Mistakes (8 Cái Bẫy Chí Mạng Ở Board 03 & Cách Phòng Chống Bằng Code)

| # | Sai lầm phổ biến của người mới làm Agent | Triệu chứng & Hậu quả thực tế | Giải pháp Kỹ thuật Bắt buộc áp dụng ngay trong `v0.3` |
|---|---|---|---|
| **1** | **Vòng lặp vô tận đốt sạch ví tiền (`Unbounded Infinite Loop`)** | Agent gọi tool bị thiếu quyền hoặc tìm không thấy tài liệu, cứ cố gọi lại y hệt hoặc đổi 1 chữ vô nghĩa suốt 200 vòng trong lúc bạn đi ngủ → Sáng dậy cháy `$20–$50` tiền OpenAI API cho 1 request duy nhất! | Khóa 3 tầng bảo vệ cứng trong cả Pure Python lẫn LangGraph: **(a)** `max_steps` mặc định `= 6` (tối đa API cho phép `<= 10`); **(b)** `max_cost_usd` (ví dụ `$0.03/run`); **(c)** `seen_call_signatures` chặn ngay khi cùng 1 `(tool_name, canonical_args)` lặp lại quá 2 lần. |
| **2** | **Nhồi toàn bộ lịch sử & Raw JSON vào Prompt mọi bước (`Context Bloat & $O(N^2)$ Cost`)** | Bước 1 tool RAG trả về 5 chunks (3,000 tokens), bước 2 tool `list_tasks` trả về 40 tasks JSON (4,000 tokens)... Đến bước 6 mỗi lần gọi LLM gánh 25,000 input tokens → Vừa tốn tiền gấp 8 lần, vừa chậm, vừa dính hiệu ứng *"Lost in the Middle"* làm LLM quên mất câu hỏi gốc! | Tách **Graph State lưu DB** khỏi **LLM Prompt View** qua `ContextBudgetManager` (`B3-T05`): Tool chỉ trả về các trường thật sự cần thiết (projection), và các `ToolMessage` cách hiện tại `> 2` lượt được rút gọn thành tóm tắt `< 300 ký tự` kèm ghi chú cốt lõi trong `working_notes`. |
| **3** | **Hội chứng "Cây búa Agent" (`Agent Hammer Syndrome` — Nhầm Workflow thành Agent)** | Đưa cả những tác vụ định dạng biên bản cố định hay phân loại ticket 1 bước vào `StateGraph` có `Planner` + `Executor` + `Reviewer` → Thời gian phản hồi vọt từ `1.8 giây` lên `19 giây` mà độ ổn định lại kém hơn! | Luôn đặt `triage_router_node` ở cửa ngõ hoặc tách hẳn endpoint Deterministic Workflow (`B3-T01`); đối với nhánh Agent, nếu `ExecutionPlan.complexity == "SIMPLE"` thì tự động bypass `reviewer_node` (`B3-T03`). |
| **4** | **Quên tính `Idempotency` khi Retry hoặc Resume sau `interrupt()`** | Mạng tới Neon bị đứt đúng lúc vừa `INSERT` xong 1 task mới nên bước đó retry, hoặc code đặt lệnh tạo bản ghi phía trên dòng `interrupt()` trong cùng 1 node → Hệ thống tạo ra 2–3 tasks trùng hệt nhau trong workspace của sếp! | **(a)** Với mutating tools: truyền/lưu `idempotency_key` gắn với `(thread_id, step, tool_call_id)`; **(b)** Trong LangGraph, tách `approval_gate_node` thành node riêng chỉ làm nhiệm vụ `interrupt(payload)`, mọi lệnh ghi DB thật nằm ở `tool_execution_node` phía sau nó (`B3-T07`). |
| **5** | **Nuốt nhầm `GraphInterrupt` bằng `try...except Exception:` rộng** | Bạn bọc cả hàm `approval_gate_node` trong `try: ... interrupt(payload) ... except Exception as e: return {"error": str(e)}` → Lệnh `interrupt()` **tê liệt hoàn toàn**, đồ thị không bao giờ tạm dừng vì ngoại lệ điều khiển nội bộ của LangGraph đã bị khối `except` của bạn bắt mất! | Tuyệt đối **không** bọc dòng gọi `interrupt()` bên trong khối `try...except Exception:`. Chỉ bọc `try/except` cụ thể quanh các thao tác parse JSON hoặc gọi mạng/DB riêng lẻ. |
| **6** | **Để Exception từ Tool làm sập tiến trình thay vì làm Error Feedback cho LLM** | LLM truyền ngày `due_date="31/02/2026"` (ngày không tồn tại), hàm Python văng `ValueError` không được bắt → Toàn bộ phiên chạy `5` bước trước đó sập với HTTP `500`, người dùng phải gõ lại từ đầu! | Bọc bộ thực thi trong `ToolRegistry` (`B3-T02`): bắt `ValidationError`, `ValueError`, `TimeoutError` và trả về `ToolMessage` mang nội dung hướng dẫn sửa rõ ràng (`"Lỗi tham số due_date: Ngày 31/02 không hợp lệ, vui lòng dùng định dạng YYYY-MM-DD hợp lệ"`). LLM tự sửa đúng đến 95% ngay ở bước kế tiếp! |
| **7** | **Treo HTTP Request bằng `asyncio.sleep` / `Event.wait` để chờ Human Approval** | Giữ kết nối `POST /runs` mở suốt 30 phút chờ người dùng bấm nút trên UI → Hết sạch Uvicorn worker, client bị dính `504 Gateway Timeout` sau 60 giây, và nếu server restart thì mất sạch trạng thái! | Sử dụng đúng chuẩn `interrupt()` + `AsyncPostgresSaver`: lệnh `POST /runs` kết thúc ngay trong vài giây với `status="WAITING_APPROVAL"`, giải phóng 100% kết nối; khi người dùng duyệt (dù 2 phút hay 2 ngày sau) thì gọi request độc lập `POST /runs/{thread_id}/resume`. |
| **8** | **Tự phản biện (`Self-Reflection`) mù quáng không có Rubric & Trần lặp** | Hỏi LLM chung chung *"Câu trả lời trên đã hay chưa? Hãy cải thiện nó"* → LLM luôn cố bới lông tìm vết sửa câu chữ vòng vo suốt 10 vòng hoặc tự bịa thêm số liệu cho "có vẻ đầy đủ hơn"! | `reviewer_node` (`B3-T06`) chỉ chấm theo **Checklist nhị phân khách quan** (Đủ mục trong `Plan`? Đúng quy ước `WorkspaceMemory`? Có mã `[Doc#Chunk]` thật từ Tool output?) và khóa cứng `max_revisions = 2`. |

---

## 14. Practical Applications (Ứng Dụng Thực Chiến Vào Công Việc Hàng Ngày — Phân Tích Đủ 7 Chiều Theo `PART 7`)

Với tư cách là một **Game Publisher & Quản lý hệ thống Account** thường xuyên xử lý tài liệu vận hành, bản địa hóa (Localization), nghiên cứu thị trường/đối thủ và điều phối đầu việc, ngay khi hoàn thành `Personal Workforce v0.3`, bạn đã có thể đưa hệ thống vào giải quyết **3 bài toán công việc thật** (nhớ nguyên tắc bảo mật công ty: chỉ nạp tài liệu SOP mẫu/đã ẩn danh hoặc quy trình cá nhân của bạn khi dùng API ngoài):

### Ứng dụng 1: Lập Kế Hoạch Nghiên Cứu Đối Thủ Phát Hành & Tổng Hợp Ma Trận So Sánh *(Nhóm A: Research & Analysis)*
1. **Bài toán thực tế**: Khi chuẩn bị ra mắt một bản cập nhật sự kiện hoặc dòng sản phẩm mới, bạn phải đọc tài liệu ghi chú thị trường đã thu thập, đối chiếu cơ chế gói nạp/sự kiện của 3 đối thủ với danh sách tính năng hiện có của dự án mình, rồi lập bảng khoảng trống (Gap Analysis) và đề xuất đầu việc. Làm tay mất 3–4 giờ đọc chéo và rất dễ bỏ sót tiêu chí.
2. **Agent (`v0.3`) có thể làm gì**: Nhận mục tiêu → tự sinh `ExecutionPlan` (Bước 1: truy xuất kho tài liệu nghiên cứu đã nạp trong `pgvector` theo từng đối thủ; Bước 2: đọc danh sách task/tính năng hiện tại của dự án trong Postgres; Bước 3: nếu thấy thiếu thông tin về cơ chế VIP của đối thủ B thì tự đặt truy vấn tìm kiếm hẹp hơn; Bước 4: tổng hợp bảng so sánh theo đúng mẫu `WorkspaceMemory` và kiểm định nguồn trích dẫn qua `reviewer_node`).
3. **Agent KHÔNG nên làm gì**: Không tự ý cào (scrape) trái phép các trang web có chặn anti-bot/đăng nhập, và **tuyệt đối không tự ra quyết định chốt giá bán hay thay đổi lộ trình kinh doanh** thay cho Product/Publishing Lead.
4. **Công nghệ sử dụng ở `v0.3`**: `LangGraph StateGraph` (`planner_node` → `executor_node` → `search_sop_chunks` + `list_workspace_tasks` → `synthesizer_node` → `reviewer_node`) + `ContextBudgetManager`.
5. **Mức độ tự động hóa phù hợp**: **Tự động 90% ở khâu thu thập chéo & lập bản nháp có dẫn nguồn** (`READ_ONLY` tools chạy xuyên suốt không làm phiền con người); con người quyết định chiến lược cuối cùng.
6. **Khi nào cần Human Approval**: Khi từ bản phân tích đó, Agent đề xuất lệnh **`create_or_update_task` hàng loạt** để giao việc nghiên cứu sâu vào bảng backlog thật của dự án → Kích hoạt `interrupt()` để bạn chọn lọc giữ lại task nào đáng làm.
7. **Giá trị kinh tế / năng suất đo lường được**: Rút ngắn thời gian tổng hợp sơ bộ từ **3.5 giờ xuống còn ~15 phút** (5 phút Agent chạy & dẫn nguồn + 10 phút bạn đọc kiểm chứng các đoạn trích dẫn gốc), chi phí API `< $0.02 / báo cáo`.

---

### Ứng dụng 2: Đối Soát Quy Chuẩn Bản Địa Hóa (`Localization & Content QA`) Nhiều Bước *(Nhóm B & D: Document Knowledge + Game Operations)*
1. **Bài toán thực tế**: Trong phát hành game và sản xuất media, một bản cập nhật có hàng chục hạng mục nội dung/thông báo sự kiện phải tuân thủ nghiêm ngặt Glossary thuật ngữ đã khóa, quy định độ dài ký tự UI và chính sách từ ngữ cấm của từng cửa hàng ứng dụng. Rà soát bằng mắt khi mệt cuối ngày rất dễ lọt thuật ngữ dịch sai hoặc sai tên vật phẩm.
2. **Agent (`v0.3`) có thể làm gì**: Nhận gói nội dung sự kiện cần kiểm duyệt → tra cứu chéo cả bảng quy ước dài hạn trong `WorkspaceMemory` lẫn kho SOP Bản địa hóa & Chính sách Store trên `pgvector` → phát hiện từng mục lệch thuật ngữ, chỉ rõ dòng sai + mã đoạn SOP quy định → tự động soạn thảo phiếu lỗi (Bug/QA Tasks) có gắn mức độ ưu tiên `P0/P1`.
3. **Agent KHÔNG nên làm gì**: Không dùng vòng lặp Agent tự chủ nặng nề cho khâu kiểm tra chính tả/đếm số lượng ký tự thuần túy (việc đếm ký tự hay khớp regex mã placeholder `{0}` / `[[ICON]]` phải viết bằng một **Deterministic Python Tool** chính xác 100% cho Agent gọi, không bao giờ bắt LLM tự đếm chữ bằng mắt!), và không tự ý ghi đè bản dịch chính thức lên hệ thống live.
4. **Công nghệ sử dụng ở `v0.3`**: Hybrid kết hợp **Deterministic Validation Tool** + `pgvector RAG` + `Long-term WorkspaceMemory` + `Evaluator-Optimizer (reviewer_node)`.
5. **Mức độ tự động hóa phù hợp**: **Bán tự động có kiểm định hai lớp** (Code Python kiểm tra cú pháp cứng + Agent kiểm tra ngữ nghĩa/SOP + Con người duyệt bản sửa cuối).
6. **Khi nào cần Human Approval**: Trước khi ghi nhận hàng loạt QA Bug Tasks vào bảng vận hành hoặc cập nhật bổ sung một thuật ngữ mới vào `WorkspaceMemory` dùng chung.
7. **Giá trị kinh tế / năng suất đo lường được**: Giảm **> 70% lỗi sai thuật ngữ nhất quán** lọt ra bản phát hành thử nghiệm, tiết kiệm **4–6 giờ rà soát thủ công mỗi đợt cập nhật nội dung**.

---

### Ứng dụng 3: Rà Soát Sức Khỏe Vận Hành Hệ Thống Account / Dự Án & Chuẩn Bị Lệnh Điều Phối Tuần *(Nhóm C & E: Workflow Automation + Personal Productivity)*
1. **Bài toán thực tế**: Cuối mỗi tuần hoặc đầu mỗi ca trực, bạn phải kiểm tra hàng chục đầu việc quản lý hệ thống Account và vận hành dự án: việc nào đang quá hạn SLA, việc nào bị kẹt chờ bên thứ ba, việc nào đã xong cần đóng, sau đó cập nhật lại trạng thái bảng task và viết báo cáo tuần gửi cấp trên.
2. **Agent (`v0.3`) có thể làm gì**: Tự động truy vấn danh sách tasks theo bộ lọc trạng thái/thời hạn, đối chiếu với SLA quy định trong SOP vận hành Account, nhóm các đầu việc có nguy cơ trễ hạn, soạn thảo bản báo cáo tuần chuẩn cấu trúc **và chuẩn bị sẵn gói lệnh `bulk_change_task_status`**.
3. **Agent KHÔNG nên làm gì**: Tuyệt đối không tự động khóa/xóa tài khoản khách hàng thật, không tự động đóng các task nhạy cảm liên quan đến thanh toán/bảo mật và không tự động gửi email báo cáo thẳng cho sếp khi chưa qua mắt bạn duyệt.
4. **Công nghệ sử dụng ở `v0.3`**: `LangGraph` + `AsyncPostgresSaver` + **`approval_gate_node` (`interrupt` & `Command(resume=...)`)** qua FastAPI endpoints `/runs` và `/resume`.
5. **Mức độ tự động hóa phù hợp**: **Human-Gated Execution (Chuẩn bị tự động 100%, Thực thi ghi dữ liệu 100% qua cổng người duyệt)**.
6. **Khi nào cần Human Approval**: Ngay tại bước thực thi `bulk_change_task_status` hoặc xuất chốt báo cáo tuần — giao diện/API hiện rõ bảng Diff (*"Sắp chuyển 4 tasks từ `IN_PROGRESS` sang `OVERDUE_ESCALATED`"*), bạn dùng quyền `EDIT` bỏ ra 1 task đã xử lý miệng với đồng nghiệp rồi bấm `Approve` cho 3 tasks còn lại cập nhật vào Postgres trong 1 giây!
7. **Giá trị kinh tế / năng suất đo lường được**: Tiết kiệm **2–3 giờ tổng hợp báo cáo & dọn bảng task mỗi tuần (~10–12 giờ/tháng)**, đồng thời giữ rủi ro cập nhật nhầm dữ liệu vận hành ở mức **0%** nhờ cổng HITL.

---

## 15. Job Relevance (Trọng Tâm Phỏng Vấn AI Agent Engineer Tại TP.HCM)

### 15.1. Vị Thế Của Board 03 Trên Thị Trường Tuyển Dụng TP.HCM (2026–2027)
Khi rà soát các JD tuyển dụng thực tế tại TP.HCM cho các vị trí **AI Agent Engineer, Junior Generative AI Engineer, AI Automation Engineer, AI Application Engineer** (tại các công ty Product, Startup AI, Tech/Media/Game Studio và Agency chuyển đổi số trên ITviec / LinkedIn Việt Nam):
- Hơn **80% ứng viên Junior/Fresher** nộp CV ghi chữ *"Biết làm AI Agent với LangChain/LangGraph"*, nhưng khi vào phỏng vấn kỹ thuật bị hỏi sâu *"Bên dưới `create_react_agent` mảng messages biến đổi thế nào khi có 2 tool calls? Nếu server Uvicorn restart lúc đang chờ user bấm Approve thì chuyện gì xảy ra? Làm sao em test Agent bằng `pytest` mà không tốn tiền gọi OpenAI?"* thì **ấp úng không trả lời được** vì họ chỉ copy-paste 15 dòng tutorial!
- Với xuất phát điểm **trái ngành không có bằng CNTT**, chính việc bạn mang vào buổi phỏng vấn:
  1. Một repo có **cả 2 động cơ tự gõ tay** (`pure_python/` và `langgraph_v03/`) kèm bài phân tích **`ADR-002`** sắc sảo;
  2. Kiến trúc **`AsyncPostgresSaver` + `interrupt()` HITL** sống sót qua bài test tắt-bật server thật;
  3. Tư duy biết từ chối dùng Agent bừa bãi (**`ADR-001` Hybrid Workflow + Agent**);
  4. Bộ **`pytest` với `FakeScriptedLLM`** kiểm thử tất định mọi góc khuất vòng lặp...
  ...sẽ lập tức đưa bạn từ nhóm *"ứng viên trái ngành học lướt"* nhảy thẳng lên nhóm **Top 10% ứng viên Junior có tư duy Software Engineering thực thụ** trong mắt Tech Lead!

### 15.2. Sáu Câu Hỏi Phỏng Vấn Thực Chiến Cấp Độ Junior/Entry Cho Board 03 (Bạn Phải Trả Lời Trôi Chảy Khi Nghiệm Thu)

1. **Câu hỏi 1 (Kiến trúc & Tư duy Sản phẩm)**: *"Công ty anh có quy trình đọc hóa đơn/tài liệu PDF, trích xuất 8 trường cố định rồi lưu vào PostgreSQL. Em sẽ thiết kế một Autonomous Agent hay một Workflow cho bài toán này? Tại sao?"*
   - *Điểm ăn tiền*: Khẳng định chọn **Deterministic Workflow** (Document Parsing + Structured Output Pydantic + Deterministic Validation Rule + DB Insert), chỉ bật cờ đẩy sang hàng đợi review của con người khi độ tự tin/validation thất bại. Giải thích rõ 3 lý do không dùng Autonomous Agent: độ trễ cố định thấp, chi phí token rẻ gấp 3–5 lần và không có rủi ro Agent tự ý rẽ nhánh ngoài quy trình tài chính.
2. **Câu hỏi 2 (Hiểu sâu dưới nắp máy — Under the Hood)**: *"Em hãy mô tả chính xác những gì diễn ra ở tầng HTTP/Messages của LLM API khi một Single Agent thực hiện nhiệm vụ gọi 2 công cụ liên tiếp mà không dùng bất kỳ framework nào?"*
   - *Điểm ăn tiền*: Vẽ/nói rành mạch cấu trúc mảng `messages`, vai trò của `assistant.tool_calls[].id`, cách Tool Dispatcher validate bằng Pydantic, bắt ngoại lệ gói thành message `role="tool"` khớp `tool_call_id` để LLM tự sửa tham số ở vòng lặp kế, và 3 chốt chặn thoát vòng lặp (`max_steps`, `max_cost_usd`, `duplicate_signature_guard`).
3. **Câu hỏi 3 (LangGraph Core)**: *"Trong LangGraph, `Reducer` trong `StateGraph` giải quyết vấn đề gì? Điều gì xảy ra nếu em định nghĩa `messages: list` mà quên `Annotated[..., add_messages]`?"*
   - *Điểm ăn tiền*: Giải thích cơ chế cập nhật trạng thái bất biến theo super-step: không có reducer thì giá trị trả về từ Node mới sẽ **ghi đè (overwrite)** làm mất sạch lịch sử message của các bước trước; có reducer thì LangGraph gộp (append/merge by message ID) an toàn và mở đường cho các nhánh chạy song song ở Multi-Agent.
4. **Câu hỏi 4 (Human-in-the-Loop & Persistence trên Production)**: *"Làm thế nào em thiết kế tính năng bắt Agent phải xin phép người dùng trước khi xóa dữ liệu, biết rằng người dùng có thể mất 3 tiếng sau mới mở app bấm nút Duyệt và trong thời gian đó server có thể deploy bản mới?"*
   - *Điểm ăn tiền*: Trình bày trọn luồng `PostgresSaver` + `interrupt(payload)` + tách riêng `approval_gate_node` (0 tốn RAM/worker chờ, state đã bền vững trong Postgres theo `thread_id`), cách resume bằng `Command(resume=...)` hỗ trợ cả `APPROVE / EDIT / REJECT`, và cách chống race-condition bấm đúp bằng `409 Conflict` atomic check.
5. **Câu hỏi 5 (Quản trị Chi phí & Context Window)**: *"Khi Agent chạy tới bước thứ 8–10, nhiều tool trả về JSON rất dài làm chi phí tăng vọt và model bắt đầu trả lời lộn xộn. Em xử lý thế nào?"*
   - *Điểm ăn tiền*: Trình bày 3 kỹ thuật đã tự cài đặt: (1) Thiết kế ACI Tool chỉ trả về projection các cột cần thiết thay vì `SELECT *`; (2) `ContextBudgetManager` nén các `ToolMessage` cũ theo cụm (bảo toàn cặp `AIMessage[tool_calls] ↔ ToolMessage`) trước khi gọi LLM trong khi vẫn giữ full state trong Postgres để audit; (3) Ghi tóm tắt tiến độ vào `ExecutionPlan` / `working_notes`.
6. **Câu hỏi 6 (Phân biệt Khái niệm Cốt lõi)**: *"Phân biệt giúp anh `Agent`, `Tool`, `Framework`, `Orchestrator` và `Harness` trên chính dự án `Personal Workforce` của em?"*
   - *Điểm ăn tiền*: Trả lời sắc nét 100% theo Mục 4.3 kèm ví dụ tên file/class thật trong repo của bạn.

---

## 16. Dependencies on Previous Boards & Cầu Nối Sang Board 04

### 16.1. Phụ Thuộc Bắt Buộc Từ `BOARD 01 (v0.1)` và `BOARD 02 (v0.2)`

> **Cảnh báo từ Mentor (`PART 14 Rule 1 & Rule 11`)**: Tuyệt đối không bước vào Tuần 9 nếu các móng dưới đây từ Board 01–02 còn lung lay. Trước Ngày 1 của Tuần 9, hãy tự kiểm tra nhanh 6 gạch đầu dòng đầu vào này:

| Nguồn phụ thuộc | Thành phần Kỹ thuật & Mã nguồn cần có sẵn | Board 03 dùng nó vào việc gì? | Nếu còn yếu thì phải ôn lại gì trong 2 giờ trước khi mở Board 03? |
|---|---|---|---|
| **Từ BOARD 01 (`v0.1`)** | **Python OOP, Type Hints, `asyncio` (`async/await`) & Exception Handling** | Viết `PurePythonAgentRunner`, các async Nodes của LangGraph và `asyncio.wait_for` timeout cho Tools. | Ôn lại `async def`, `await`, `try/except/finally` và cách dữ liệu `dict` / `list` tham chiếu trong Python (tránh lỗi mutate state in-place). |
| **Từ BOARD 01 (`v0.1`)** | **PostgreSQL trên Neon Serverless, SQL Transactions, SQLAlchemy 2.0 & Alembic** | Lưu bảng `agent_runs`, `agent_steps`, `workspace_memories` và chia sẻ cùng Neon instance cho `AsyncPostgresSaver`. | Kiểm tra lại chuỗi kết nối Neon và thao tác `alembic revision --autogenerate` / `upgrade head`. |
| **Từ BOARD 01 (`v0.1`)** | **FastAPI Routers, Dependency Injection, Auth cơ bản & `pytest`** | Phơi bày cụm API `/api/v1/agent/runs/*` ở `B3-T08` và viết bộ test tự động xuyên suốt 8 Tasks. | Xem lại cách dùng `httpx.AsyncClient` test FastAPI và fixture `pytest`. |
| **Từ BOARD 02 (`v0.2`)** | **`Pydantic v2` & LLM Structured Outputs (`response_format`)** | Ép LLM sinh đúng cấu trúc `ExecutionPlan`, `TriageDecision`, `ReflectionVerdict` và validate đầu vào mọi `ToolSpec`. | Ôn lại `BaseModel`, `Field(description=...)`, `Literal`, `model_validate`, `model_dump`. |
| **Từ BOARD 02 (`v0.2`)** | **Single-turn Function / Tool Calling & Token/Cost Calculation** | Nâng cấp từ gọi 1 tool đơn lẻ thành vòng lặp đa bước liên hoàn và cộng dồn `accumulated_cost_usd` chính xác. | Xem lại cấu trúc phản hồi `tool_calls` trong lớp `LLMClient` bạn đã viết ở Tuần 6. |
| **Từ BOARD 02 (`v0.2`)** | **Kho Tri Thức `pgvector` RAG (`search_sop_chunks` có trả về Citation)** | Đóng vai trò là công cụ tra cứu tri thức chủ lực số 1 để `Personal Work Agent v0.3` tra cứu SOP trước khi lập kế hoạch và kiểm định ở `reviewer_node`. | Đảm bảo trong Neon Postgres đã nạp sẵn ít nhất 3–5 tài liệu SOP mẫu có chia chunk sạch sẽ từ cuối Tuần 8. |

### 16.2. Cầu Nối Mở Đường Lên `BOARD 04 – Multi-Agent, MCP & Harness Engineering (v0.4)`

Khi bạn hoàn thành trọn vẹn `Personal Workforce v0.3` theo đúng đặc tả trên, bạn đã sở hữu một nền móng cực kỳ vững chắc để bước sang **Tuần 14–18 (`Board 04`)** mà không gặp bất kỳ cú sốc kiến trúc nào:
1. **Từ `Single Agent Graph` → `Multi-Agent Supervisor Orchestrator`**: Khi một đồ thị đơn phải gánh tới 15–20 tools khác nhau, độ chính xác chọn tool của LLM bắt đầu tụt giảm — đó chính là lý do kỹ thuật tự nhiên để ở Board 04 bạn tách `PersonalWorkAgent` thành các Sub-agents chuyên môn hóa (`Research Agent`, `Analyst Agent`, `Planner Agent`, `Executor Agent`, `Reviewer Agent`) dưới sự điều phối của `Supervisor Graph`.
2. **Từ `Internal ToolRegistry` → `Standardized MCP Server (FastMCP)`**: Danh mục `ToolSpec` sạch sẽ bạn viết ở `B3-T01` sẽ được tách rời thành một **`MCP Server`** độc lập chuẩn giao thức Model Context Protocol để nhiều Agent (và cả Claude Desktop / IDE) có thể tái sử dụng chung.
3. **Từ `3 Chốt chặn sơ khởi` → `Dedicated Execution Harness`**: Các mầm mống `max_steps`, `max_cost_usd` và `approval_gate_node` của `v0.3` sẽ được nâng cấp thành một lớp **`ExecutionHarness`** bài bản bao quanh hệ thống: phân quyền RBAC theo từng Agent/Tool (`Tool Permissions`), cô lập đường dẫn đọc/ghi file (`Filesystem Sandboxing`), `Pre/Post Execution Hooks`, `Retry/Fallback Recovery` và `Immutable Audit Trail`!
4. **Mở khóa Vũ khí Năng suất**: Vì bạn đã hoàn thành **13 tuần (Board 01 → Board 03) tự gõ tay 100%** và nắm chắc từng con ốc vít bên dưới cả Backend, RAG lẫn LangGraph Agent, bắt đầu từ Ngày 1 của **Board 04**, bạn chính thức được phép **mở khóa sử dụng AI Coding Assistant ở vai trò người kiến trúc sư kiểm soát code** để tăng tốc độ xây dựng hệ thống Multi-Agent & Production Portfolio!
