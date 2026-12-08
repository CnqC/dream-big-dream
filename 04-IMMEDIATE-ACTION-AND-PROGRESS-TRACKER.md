# KẾ HOẠCH HÀNH ĐỘNG 7 NGÀY ĐẦU TIÊN (`SECTION K`) & BẢNG ĐIỀU KHIỂN TIẾN ĐỘ (`PART 16`)
> Thuộc hệ thống [00-MASTER-ROADMAP.md](./00-MASTER-ROADMAP.md) — Nơi bạn mở ra đầu tiên mỗi buổi tối lúc `21:15` và mỗi Ca Đọc & Thiết Kế Ban Ngày (Laptop cá nhân)!

---

## SECTION K – IMMEDIATE ACTION PLAN (KẾ HOẠCH KHỞI ĐỘNG 7 NGÀY ĐẦU TIÊN)

> **Mục tiêu của 7 ngày đầu tiên (Tuần 01 / Board 01)**:
> 1. Thiết lập xong môi trường lập trình Python siêu nhẹ (`< 150MB RAM`, không đơ máy `RAM <= 8GB`), **tắt hoàn toàn AI sinh code tự động**.
> 2. Khởi tạo kho Git chuẩn chỉnh cho `Personal Workforce` và kết nối thành công tới **Neon Serverless PostgreSQL Free Tier** (để sẵn sàng cho các tuần sau, tốn 0MB RAM máy bạn).
> 3. Tự tay gõ 100% các cấu trúc dữ liệu nền tảng của Python (`str`, `list`, `dict`, `set`, `tuple`, đọc/ghi JSON) thông qua module xử lý dữ liệu Task đầu tiên trong bộ nhớ + chạy xanh những bài `pytest` đầu đời!

### Lịch Hành Động Chi Tiết Từng Ngày (Ngày 1 → Ngày 7)

#### Ngày 1: Thiết lập "Phòng Tập Cơ Tay" Siêu Nhẹ & Kỷ luật Tắt AI Code-Gen
- **Ca Đọc & Thiết Kế Ban Ngày (Laptop) (`30 phút`)**:
  - Đọc trọn vẹn [00-MASTER-ROADMAP.md](./00-MASTER-ROADMAP.md) và [BOARD 01](./boards/BOARD-01-02-Foundation-and-LLM-RAG.md) để nắm bức tranh `v0.1`.
  - Tạo tài khoản miễn phí trên [Neon.tech](https://neon.tech/) (chưa cần tạo bảng ngay, chỉ đăng ký sẵn bằng GitHub để có Serverless Postgres Free dùng chung cho cả Laptop cá nhân lẫn PC ở nhà).
- **Buổi tối tại nhà (`21:15 – 22:45` · `90 phút`)**:
  1. Cài đặt **`uv`** (trình quản lý Python siêu nhẹ viết bằng Rust): mở PowerShell chạy `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`.
  2. Dùng `uv` cài Python `3.12` chuẩn và tạo thư mục dự án `personal-workforce` ngoài ổ đĩa làm việc của bạn (`uv init personal-workforce --python 3.12`).
  3. Mở VS Code: **TẮT Copilot / Tabnine / mọi extension AI Autocomplete** trong workspace `personal-workforce` (chỉ giữ extension chính thức `Python` + `Ruff` của Astral để báo lỗi cú pháp nhẹ nhàng).
  4. Khởi tạo `git init`, tạo `.gitignore` chuẩn Python và commit đầu tiên: `chore: initialize personal-workforce repo with uv`.
- **Bằng chứng nghiệm thu Ngày 1**: Chụp/dán kết quả lệnh `uv run python --version`, `git status` và `pytest --version` chạy thành công tốn dưới 100MB RAM.

#### Ngày 2: Tư duy Biến, Kiểu Dữ Liệu Nguyên Thủy, Chuỗi (`str`) & Hàm Thuần Khiết (`Pure Functions`)
- **Ca Đọc & Thiết Kế Ban Ngày (Laptop) (`35 phút`)**:
  - Đọc mục [Python Official Tutorial — Sections 3 & 4.7–4.8 (Strings, Lists, Functions)](https://docs.python.org/3/tutorial/index.html) *(chỉ đọc đúng mục chuỗi, slicing và định nghĩa hàm `def`, đối chiếu sự khác biệt với C#: Python dùng thụt lề thay `{}` và dynamic typing kèm Type Hints)*.
- **Buổi tối tại nhà (`21:15 – 23:00` · `105 phút` — Tự gõ tay 100%)**:
  - Tạo file `src/personal_workforce/utils/text_normalizer.py`: Tự viết 3 hàm có **Type Hints đầy đủ** (`def normalize_task_title(raw: str) -> str`, `def extract_tags(text: str) -> list[str]`, `def slugify_workspace(name: str) -> str`) xử lý chuỗi bẩn (khoảng trắng thừa, ký tự đặc biệt, trích xuất `#tag`).
- **Bằng chứng nghiệm thu Ngày 2**: File code tự gõ có Type Hints + tự chạy thử với 5 chuỗi đầu vào biên (chuỗi rỗng `""`, toàn khoảng trắng `"   "`, tiếng Việt có dấu).

#### Ngày 3: Cấu Trúc Dữ Liệu Sống Còn Của AI Engineer — `list`, `dict`, `set`, `tuple`
- **Ca Đọc & Thiết Kế Ban Ngày (Laptop) (`40 phút`)**:
  - Đọc mục [Python Official Tutorial — Section 5 (Data Structures: More on Lists, Tuples, Sets, Dictionaries, Looping Techniques)](https://docs.python.org/3/tutorial/datastructures.html).
  - *Tại sao sống còn?* Toàn bộ messages gửi cho LLM, JSON Schema của Tool Calling và State của LangGraph thực chất đều là **`list[dict[str, Any]]` lồng nhau**!
- **Buổi tối tại nhà (`21:15 – 23:00` · `105 phút` — Tự gõ tay 100%)**:
  - Tạo file `src/personal_workforce/domain/task_memory_ops.py`: Tự viết các hàm thao tác trên danh sách dictionary đại diện cho các Task vận hành (thêm task, lọc task theo `status` & `priority`, khử trùng lặp tag bằng `set`, thống kê số lượng task theo từng `account_id` trả về `dict[str, int]`).
- **Bằng chứng nghiệm thu Ngày 3**: Không dùng thư viện ngoài, không hỏi AI viết hộ vòng lặp; giải thích được vì sao tra cứu key trong `dict`/`set` nhanh hơn duyệt `list`.

#### Ngày 4: Đọc/Ghi File, Duyệt Cây `JSON` Lồng Nhau & Bắt Lỗi Tường Minh (`try / except`)
- **Ca Đọc & Thiết Kế Ban Ngày (Laptop) (`35 phút`)**:
  - Đọc mục [Python Official Tutorial — Section 7.2 (Reading and Writing Files with `json`) & Section 8.1–8.4 (Errors and Exceptions)](https://docs.python.org/3/tutorial/errors.html).
- **Buổi tối tại nhà (`21:15 – 23:00` · `105 phút` — Tự gõ tay 100%)**:
  - Viết module `storage_json.py` dùng `pathlib.Path` và `json` để lưu/đọc danh sách Tasks ra file `.json` UTF-8.
  - Tự định nghĩa class lỗi riêng `TaskNotFoundError(Exception)` và `InvalidTaskPayloadError(Exception)`; bắt lỗi cụ thể khi file chưa tồn tại hoặc file JSON bị hỏng cú pháp (cấm viết `except Exception: pass` nuốt lỗi!).
- **Bằng chứng nghiệm thu Ngày 4**: Xử lý êm ái trường hợp file bị thiếu/rỗng/sai định dạng mà chương trình không crash mù mờ.

#### Ngày 5: Nghỉ Tối Xả Hơi Hoặc Ôn Nhẹ *(Giữ đúng nhịp bền vững 24 tuần)*
- **Ca Đọc & Thiết Kế Ban Ngày (Laptop) (`30 phút`)**: Tự đọc lại code 4 ngày đầu của chính mình, ghi ra 3 chỗ thấy code còn dài dòng hoặc chưa chắc cú pháp.
- **Buổi tối**: Tập thể dục 2 tiếng như thường lệ, **nghỉ code buổi tối** để não tiêu hóa kiến thức và tái tạo năng lượng cho 2 ngày cuối tuần.

#### Ngày 6 (Thứ Bảy): Làm Chủ `pytest` — Biến Mọi Năng Lực Thành Bằng Chứng Tự Động
- **Khung Deep Work Cuối Tuần (`3 – 3.5 giờ` — Tự gõ tay 100%)**:
  - Đọc [pytest Get Started Official Docs](https://docs.pytest.org/en/stable/getting-started.html) *(chỉ đọc trang Getting Started + cách dùng `pytest.raises` và `@pytest.fixture` cơ bản)*.
  - Cài `uv add --dev pytest` và viết bộ `tests/unit/test_task_ops.py` gồm **ít nhất 10 test cases** (cả trường hợp đúng *happy path*, trường hợp biên *edge cases* và trường hợp bắn lỗi với `pytest.raises`).
- **Bằng chứng nghiệm thu Ngày 6**: Chạy `uv run pytest -v` xanh 100% (>= 10 passed).

#### Ngày 7 (Chủ Nhật): Tổng Kết Tuần 01, Nghiệm Thu `Reverse Grill` Cùng Mentor & Lên Dây Cót Tuần 02
- **Khung Deep Work Cuối Tuần (`2.5 – 3 giờ`)**:
  1. Viết CLI mini `main.py` ghép toàn bộ hàm đã viết trong tuần (thêm, lọc, thống kê, lưu JSON các Task vận hành công việc thật của bạn).
  2. Gửi code + output `pytest` vào phiên chat với tôi (Mentor) để thực hiện **Phiên Review & Truy Vấn Ngược Cuối Tuần 01** (tôi sẽ review cấu trúc code Python của bạn, hỏi 3 câu hỏi bản chất và đưa 1 yêu cầu *Twist* 15 phút).
  3. Cập nhật bảng **Progress Tracker** ngay bên dưới để chính thức mở khóa Tuần 02 (Python OOP, Type Hints sâu, `Pydantic v2` & `asyncio`).

---

## BẢNG ĐIỀU KHIỂN VẬN HÀNH & THEO DÕI TIẾN ĐỘ SỐNG (`PART 16 — WORKING MODE`)

> **Quy tắc vận hành bất khả xâm phạm (`PART 16`)**:
> 1. **Không có bằng chứng = Chưa hoàn thành**: Mentor tuyệt đối không đánh dấu `[x]` cho bất kỳ Task hay Board nào nếu bạn chưa cung cấp code tự viết + kết quả chạy thực tế (`pytest` / log / response) + trả lời đạt câu hỏi phản biện.
> 2. **Cấm giải hộ**: Khi bạn bắt đầu một Task, bạn chỉ cần nhắn `"Bắt đầu Task [Mã Task], giảng và giao bài cho tôi"` — tôi sẽ giải thích bản chất, khoanh tài liệu, hướng dẫn khung tư duy và ra đề thực hành chứ không ném code hoàn chỉnh làm mất cơ hội rèn tay của bạn.
> 3. **Quy tắc 45 Phút**: Nếu tự gỡ bug quá 45 phút chưa ra, gửi ngay `Traceback + những gì đã thử` để tôi gợi ý đúng nút thắt.

### 1. Trạng Thái Hiện Tại (`Live Dashboard`)

| Chỉ số Theo dõi | Giá trị Hiện tại |
|---|---|
| **Current Board** | `BOARD 01 – Programming & Backend Foundation` |
| **Current Product Version** | `v0.0` → Đang hướng tới **`Personal Workforce v0.1`** |
| **Current Week** | `Week 01 / 24` *(Khởi động 7 Ngày Đầu Tiên)* |
| **Chế độ Kỷ luật AI hiện hành** | 🔒 **HAND-CODE 100%** *(Tắt AI Autocomplete; AI chỉ làm Mentor giảng bài & Code Reviewer)* |
| **Chế độ Quỹ giờ Tuần này** | `15–18h/tuần (Optimal Baseline)` *(45p giờ trống công ty + 21:15–23:00 tối + Cuối tuần)* |
| **Blockers Hiện tại** | `Không có` *(Đã giải quyết triệt để rủi ro RAM <= 8GB bằng kiến trúc `uv` + Neon Serverless Postgres)* |
| **Next Gate Milestone** | **Gate M1 (Cuối Tuần 04)**: Hoàn thành & bảo vệ thành công `Personal Workforce v0.1 (FastAPI + Neon Postgres + >=10 pytests)` |
| **Resume Breadcrumb (Việc làm đầu tiên trong 15p tới)** | Cài đặt `uv`, khởi tạo repo `personal-workforce` với Python 3.12, tắt AI Autocomplete trong VS Code (Ngày 1 - Section K). |

### 2. Hàng Đợi Task Hiện Tại & Lịch Sử Nghiệm Thu

#### Completed Tasks (Đã có bằng chứng nghiệm thu)
- [x] `INIT-00`: Hoàn tất phỏng vấn chuyên sâu `/grill-me`, hiệu chuẩn điểm xuất phát thực tế, giải bài toán phần cứng `RAM <= 8GB` và phê duyệt kiến trúc Master Roadmap 6 tháng.

#### Pending Tasks — Tuần 01 (`BOARD 01`)
- [ ] `DAY-01`: Thiết lập `uv` + Python 3.12 + Git repo `personal-workforce` + Đăng ký sẵn Neon.tech Free + Tắt AI Code-Gen.
- [ ] `B1-T01` *(Ngày 2–4)*: Luyện cơ tay Python Core — Chuỗi, `list/dict/set/tuple`, Pure Functions với Type Hints, duyệt/lưu JSON & Custom Exceptions.
- [ ] `B1-T02` *(Ngày 6–7)*: Tự viết bộ >= 10 `pytest` đầu tiên + vượt qua phiên **Mentor Code Review & Twist Challenge Tuần 01**.

### 3. Trạng Thái Năng Lực Tóm Tắt (`Competency Snapshot`)
- `Programming (Python)`: `0.5 / 3.0` *(Đang rèn ở Board 01)*
- `Backend (FastAPI)` · `Database (Postgres)`: `0.5 / 3.0` *(Mở ở Tuần 3–4)*
- `LLM Engineering`: `1.5 / 3.5` · `RAG`: `1.0 / 3.0` *(Mở ở Board 02)*
- `Single Agent`: `1.5 / 3.5` *(Mở ở Board 03)*
- `Multi-Agent`: `1.5 / 3.0` · `MCP`: `1.0 / 3.0` · `Harness Engineering`: `1.5 / 3.5` *(Mở ở Board 04)*
- `Evaluation`: `0.5 / 3.0` · `Production & Security`: `0.5 / 3.0` · `System Design`: `1.5 / 3.0` *(Hoàn thiện ở Board 05)*
