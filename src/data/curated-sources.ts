import type { CuratedSource } from '../schemas/learning.schema';

export const CURATED_SOURCES: CuratedSource[] = [
  {
    "id": "src-01",
    "title": "Astral uv — Working on Projects & Virtual Environments",
    "url": "https://docs.astral.sh/uv/guides/projects/",
    "provider": "Astral Docs",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T01"
    ],
    "weekNumbers": [
      1
    ],
    "priority": "P0",
    "estimatedReadMinutes": 25,
    "guidedPointerVi": "Đọc kỹ 2 mục 'Creating a new project' (uv init) và 'Managing dependencies' (uv add, uv run, cấu trúc pyproject.toml + uv.lock) trong 25 phút trên Laptop cá nhân.",
    "skipNoteVi": "Bỏ qua 'Building and publishing packages', 'Workspaces monorepo' nâng cao và tích hợp Docker (để dành riêng cho Tuần 23 ở Board 05).",
    "coreTakeawaysVi": [
      "uv (viết bằng Rust) gộp chung pip + venv + pyenv vào một binary duy nhất, chỉ chiếm ~15MB RAM khi chạy CLI — tối ưu tuyệt đối cho máy RAM <= 8GB.",
      "pyproject.toml khai báo các thư viện dự án cần, còn uv.lock khóa cứng mã băm phiên bản để môi trường trên Laptop cá nhân, PC ở nhà và Cloud giống hệt nhau 100%.",
      "Lệnh uv run tự động kích hoạt và đồng bộ .venv ngầm trước khi chạy pytest hoặc uvicorn, giúp tránh lỗi cài nhầm gói vào Python toàn cục của Windows."
    ],
    "scrapedMarkdown": "### Official Reference: `uv` Project Workflow (`docs.astral.sh/uv`)\n\n> \"uv manages project dependencies and environments in a deterministic lockfile (`uv.lock`), creating isolated `.venv` directories automatically without background daemon overhead.\"\n\n#### 1. Chu trình Khởi tạo & Khóa Môi trường Chuẩn `src-layout`\n```powershell\n# Khởi tạo package chuẩn với Python 3.12 ghim cứng\nuv init --package personal-workforce --python 3.12\ncd personal-workforce\n\n# Cài đặt công cụ kiểm thử & linter siêu nhẹ (dev-only)\nuv add --dev pytest ruff\n\n# Chạy module và kiểm tra phong cách code trong môi trường cô lập\nuv run python -m personal_workforce.seed_cleaner\nuv run ruff check .\nuv run pytest -v\n```\n\n#### 2. Cấu trúc `pyproject.toml` Tối Giản Chuẩn Sản Xuất\n```toml\n[project]\nname = \"personal-workforce\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12\"\ndependencies = []\n\n[dependency-groups]\ndev = [\"pytest>=8.3.0\", \"ruff>=0.9.0\"]\n```\n\n#### 3. Cạm bẫy Thực chiến & Kỷ luật RAM <= 8GB\n- **Tuyệt đối không trộn `pip install` trần** bên trong dự án đã dùng `uv`: mọi thư viện cài ngoài `uv add` sẽ không được ghi vào `uv.lock` và sẽ biến mất ngay lần `uv sync` kế tiếp.\n- **Không commit thư mục `.venv/` lên Git**: chỉ commit cả cặp `pyproject.toml` VÀ `uv.lock` để tái tạo môi trường tất định trong 3 giây ở bất kỳ máy nào.\n- **Bảo vệ RAM <= 8GB**: Tránh cài Anaconda/Conda hoặc `pandas`/`torch` nặng hàng GB cho các tác vụ làm sạch JSON thuần túy.",
    "glossary": [
      {
        "term": "pyproject.toml",
        "meaningVi": "Tệp cấu hình chuẩn PEP 621 khai báo metadata dự án và danh sách gói phụ thuộc trực tiếp."
      },
      {
        "term": "uv.lock",
        "meaningVi": "Tệp khóa phiên bản tất định (lockfile) ghi chính xác phiên bản và mã SHA của toàn bộ cây thư viện phụ thuộc."
      },
      {
        "term": "Virtual Environment (.venv)",
        "meaningVi": "Thư mục môi trường Python cô lập riêng cho từng dự án, ngăn xung đột phiên bản thư viện trên máy."
      },
      {
        "term": "src-layout",
        "meaningVi": "Cấu trúc đặt mã nguồn trong thư mục con src/<package> để buộc bộ test kiểm thử gói đã cài đặt chuẩn xác."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-02",
    "title": "Python 3.12 Official Tutorial — Data Structures & UTF-8 JSON I/O",
    "url": "https://docs.python.org/3.12/tutorial/datastructures.html",
    "provider": "Python.org",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T01"
    ],
    "weekNumbers": [
      1
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc Mục 5.1.3 (List Comprehensions), 5.3 (Tuples), 5.4 (Sets), 5.5 (Dictionaries) và Mục 7.2.2 (Saving structured data with json) trong 35 phút Ca Đọc & Thiết Kế Ban Ngày.",
    "skipNoteVi": "Bỏ qua Nested List Comprehensions 3 tầng rối mắt (khó bảo trì) và các chi tiết so sánh chuỗi byte cấp thấp ở Mục 5.8.",
    "coreTakeawaysVi": [
      "Tra cứu phần tử trong set và dict có độ phức tạp trung bình O(1) nhờ bảng băm (hash table), nhanh vượt trội so với duyệt tìm trên list O(n).",
      "Biến trong Python là tham chiếu tới vùng nhớ (object reference): sửa trực tiếp dict/list truyền vào hàm sẽ làm biến đổi ngầm dữ liệu gốc của nơi gọi.",
      "Khi đọc/ghi JSON tiếng Việt trên Windows, bắt buộc chỉ định encoding='utf-8' và ensure_ascii=False để bảo toàn dấu tiếng Việt sạch sẽ."
    ],
    "scrapedMarkdown": "### Official Reference: Python 3.12 Data Structures (`docs.python.org/3.12`)\n\n> \"5.4. Sets: A set is an unordered collection with no duplicate elements. Basic uses include membership testing and eliminating duplicate entries. 5.5. Dictionaries: Unlike sequences, dictionaries are indexed by keys, which can be any immutable type.\"\n\n#### 1. Chuẩn hóa Dữ liệu Không Đột Biến Ngầm (Non-Mutating JSON Cleaner)\n```python\nimport json\nfrom pathlib import Path\nfrom typing import Any\n\nVALID_PRIORITIES = {\"low\", \"medium\", \"high\", \"urgent\"}\n\ndef clean_task_records(raw_records: list[dict[str, Any]]) -> list[dict[str, Any]]:\n    seen_refs: set[str] = set()\n    cleaned: list[dict[str, Any]] = []\n\n    for item in raw_records:\n        ext_ref = str(item.get(\"external_ref\", \"\")).strip()\n        if not ext_ref or ext_ref in seen_refs:\n            continue\n        seen_refs.add(ext_ref)\n\n        raw_prio = str(item.get(\"priority\", \"medium\")).strip().lower()\n        tags = sorted({t.strip().lower() for t in item.get(\"tags\", []) if t.strip()})\n\n        # Tạo dict mới hoàn toàn thay vì mutate biến item gốc!\n        cleaned.append({\n            \"external_ref\": ext_ref,\n            \"title\": str(item.get(\"title\", \"\")).strip(),\n            \"priority\": raw_prio if raw_prio in VALID_PRIORITIES else \"medium\",\n            \"tags\": tags,\n        })\n    return cleaned\n\ndef save_clean_json(path: Path, payload: list[dict[str, Any]]) -> None:\n    path.parent.mkdir(parents=True, exist_ok=True)\n    with path.open(\"w\", encoding=\"utf-8\") as fp:\n        json.dump(payload, fp, ensure_ascii=False, indent=2)\n```\n\n#### 2. Cạm bẫy Thực chiến từ C#/Unity chuyển sang Python\n- **Quên `encoding=\"utf-8\"` trên Windows**: Python trên Windows đôi khi mặc định dùng `cp1252`, gây nổ `UnicodeDecodeError` ngay khi gặp dấu tiếng Việt.\n- **Dùng `item[\"priority\"]` trực tiếp trên JSON thô**: Sẽ văng `KeyError` làm sập cả lô nếu 1 bản ghi bị thiếu trường; hãy dùng `.get(key, default)` ở biên làm sạch.",
    "glossary": [
      {
        "term": "Mutability",
        "meaningVi": "Tính khả biến: list, dict, set có thể sửa nội dung tại chỗ; str, int, tuple là bất biến (immutable)."
      },
      {
        "term": "Hash Table O(1)",
        "meaningVi": "Cấu trúc bảng băm đứng sau dict và set giúp kiểm tra trùng lặp tức thì bất kể danh sách dài bao nhiêu."
      },
      {
        "term": "Context Manager (with)",
        "meaningVi": "Cơ chế đảm bảo đóng tệp/kết nối an toàn ngay cả khi khối lệnh bên trong văng ngoại lệ (tương tự using của C#)."
      },
      {
        "term": "Idempotent Deduplication",
        "meaningVi": "Khử trùng lặp lũy đẳng: chạy hàm làm sạch 1 lần hay 10 lần trên cùng đầu vào đều cho ra tập kết quả y hệt."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-03",
    "title": "Python 3.12 Official Docs — Classes, @dataclass, StrEnum & Domain Exceptions",
    "url": "https://docs.python.org/3.12/tutorial/errors.html",
    "provider": "Python.org",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T02"
    ],
    "weekNumbers": [
      1
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc Mục 8.3–8.6 (Handling, Raising & User-defined Exceptions), đối chiếu nhanh dataclass field(default_factory=...) và enum.StrEnum trong 35 phút.",
    "skipNoteVi": "Bỏ qua Metaclasses, Multiple Inheritance (MRO) phức tạp và Descriptors cấp thấp — thiết kế Domain cho Agent ưu tiên Composition phẳng, dễ tuần tự hóa.",
    "coreTakeawaysVi": [
      "Type Hints của Python 3.12 (list[str], str | None) giúp Pylance kiểm tra tĩnh rõ nét, nhưng không tự ép kiểu lúc runtime như trình biên dịch C#.",
      "Tuyệt đối dùng field(default_factory=list) cho thuộc tính danh sách trong @dataclass và dùng datetime.now(timezone.utc) có múi giờ chuẩn UTC.",
      "Cây ngoại lệ DomainError riêng giúp tách rạch ròi lỗi luật nghiệp vụ (ví dụ chuyển trạng thái sai) khỏi lỗi hạ tầng HTTP hay SQL."
    ],
    "scrapedMarkdown": "### Official Reference: User-Defined Exceptions & `@dataclass` (`docs.python.org/3.12`)\n\n> \"8.6. User-defined Exceptions: Programs may name their own exceptions by creating a new exception class. Exception classes should typically be derived from the `Exception` class, either directly or indirectly.\"\n\n#### 1. Thực thể Domain Thuần Python Có Máy Trạng Thái & Chốt Lỗi Rõ Ràng\n```python\nfrom dataclasses import dataclass, field\nfrom datetime import datetime, timezone\nfrom enum import StrEnum\nfrom uuid import UUID, uuid4\n\nclass TaskStatus(StrEnum):\n    TODO, IN_PROGRESS, BLOCKED, DONE = \"todo\", \"in_progress\", \"blocked\", \"done\"\n\nALLOWED_TRANSITIONS: dict[TaskStatus, set[TaskStatus]] = {\n    TaskStatus.TODO: {TaskStatus.IN_PROGRESS, TaskStatus.BLOCKED},\n    TaskStatus.IN_PROGRESS: {TaskStatus.DONE, TaskStatus.BLOCKED},\n    TaskStatus.BLOCKED: {TaskStatus.IN_PROGRESS},\n    TaskStatus.DONE: set(),\n}\n\nclass WorkforceDomainError(Exception):\n    \"\"\"Lớp lỗi gốc cho toàn bộ quy tắc nghiệp vụ Personal Workforce.\"\"\"\n\nclass InvalidStatusTransitionError(WorkforceDomainError):\n    def __init__(self, current: TaskStatus, target: TaskStatus) -> None:\n        super().__init__(f\"Không thể chuyển trực tiếp từ '{current}' sang '{target}'.\")\n\n@dataclass\nclass TaskEntity:\n    workspace_id: UUID\n    title: str\n    status: TaskStatus = TaskStatus.TODO\n    tags: list[str] = field(default_factory=list)\n    id: UUID = field(default_factory=uuid4)\n    updated_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))\n\n    def transition_to(self, target: TaskStatus) -> None:\n        if target not in ALLOWED_TRANSITIONS[self.status]:\n            raise InvalidStatusTransitionError(self.status, target)\n        self.status = target\n        self.updated_at = datetime.now(timezone.utc)\n```\n\n#### 2. Hai Cạm bẫy Chí mạng Cần Khóa Cứng\n- **Mutable Default Bug**: Viết `tags: list[str] = []` trong hàm hoặc class khiến mọi instance dùng chung 1 mảng bộ nhớ!\n- **Nuốt lỗi mù (`except Exception: pass`)**: Che giấu hoàn toàn lỗi logic khiến hệ thống âm thầm ghi dữ liệu hỏng xuống DB.",
    "glossary": [
      {
        "term": "StrEnum",
        "meaningVi": "Kiểu liệt kê chuỗi chuẩn Python 3.11+ vừa an toàn kiểu vừa tự tuần tự hóa sang JSON string sạch sẽ."
      },
      {
        "term": "default_factory",
        "meaningVi": "Hàm khởi tạo giá trị mặc định mới tinh cho mỗi instance trong dataclass/Pydantic, chống chia sẻ chung vùng nhớ."
      },
      {
        "term": "Timezone-aware UTC",
        "meaningVi": "Đối tượng thời gian đính kèm múi giờ UTC tường minh, tránh lỗi lệch 7 tiếng khi chạy giữa máy cá nhân và Cloud."
      },
      {
        "term": "Domain Invariant",
        "meaningVi": "Luật bất biến của nghiệp vụ luôn được bảo toàn bên trong Entity/Domain Service bất kể ai gọi tới."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-04",
    "title": "Python 3.12 asyncio — Coroutines, Event Loop, gather & Semaphore",
    "url": "https://docs.python.org/3.12/library/asyncio-task.html",
    "provider": "Python.org",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T03"
    ],
    "weekNumbers": [
      2
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc các mục 'Coroutines', 'Running Tasks Concurrently (asyncio.gather)', 'Timeouts (asyncio.wait_for / asyncio.timeout)' và đối chiếu Semaphore.",
    "skipNoteVi": "Bỏ qua Low-level Event Loop Policy, Custom Transports/Protocols và C-API Futures — ứng dụng AI Agent chỉ dùng High-level Task APIs.",
    "coreTakeawaysVi": [
      "asyncio chạy trên 1 luồng đơn (single-threaded cooperative multitasking) — rất giống Coroutine/UniTask trên Main Thread của Unity!",
      "Dùng asyncio.Semaphore(max_concurrency) để kìm số lượng HTTP/LLM requests bay ra đồng thời, tránh đụng trần Rate Limit 429.",
      "Luôn bật return_exceptions=True hoặc bắt lỗi bên trong từng worker khi dùng asyncio.gather để 1 URL timeout không đánh sập 9 tác vụ lành."
    ],
    "scrapedMarkdown": "### Official Reference: Python 3.12 `asyncio` Coroutines & Tasks (`docs.python.org/3.12`)\n\n> \"Coroutines declared with the `async`/`await` syntax is the preferred way of writing asyncio applications. `asyncio.gather()` runs awaitable objects in the sequence concurrently.\"\n\n#### 1. Gọi Đồng Thời Có Giới Hạn `Semaphore` & Thu Thập Lỗi An Toàn (`httpx`)\n```python\nimport asyncio\nimport time\nimport httpx\n\nasync def probe_one(client: httpx.AsyncClient, sem: asyncio.Semaphore, url: str) -> dict:\n    async with sem:  # Giới hạn tối đa N requests bay ra cùng lúc\n        start = time.perf_counter()\n        try:\n            resp = await client.get(url)\n            resp.raise_for_status()\n            return {\"url\": url, \"ok\": True, \"status\": resp.status_code, \"ms\": round((time.perf_counter() - start) * 1000)}\n        except (httpx.TimeoutException, httpx.HTTPError) as exc:\n            return {\"url\": url, \"ok\": False, \"error\": type(exc).__name__, \"ms\": round((time.perf_counter() - start) * 1000)}\n\nasync def fetch_batch(urls: list[str], max_concurrency: int = 3) -> list[dict]:\n    sem = asyncio.Semaphore(max_concurrency)\n    timeout = httpx.Timeout(10.0, connect=3.0)\n    # Tái sử dụng 1 AsyncClient connection pool cho cả lô!\n    async with httpx.AsyncClient(timeout=timeout) as client:\n        tasks = [probe_one(client, sem, u) for u in urls]\n        return await asyncio.gather(*tasks)\n```\n\n#### 2. Cạm bẫy Thực chiến Khi Viết Async Backend & Agent\n- **Gọi `time.sleep()` hoặc `requests.get()` trong `async def`**: Sẽ đóng băng cứng toàn bộ Event Loop — không một request nào khác của server nhúc nhích được!\n- **Tạo mới `httpx.AsyncClient()` bên trong vòng lặp `for`**: Làm mất hoàn toàn TCP/TLS Connection Pooling và gây cạn kiệt cổng socket khi tải tăng.",
    "glossary": [
      {
        "term": "Event Loop",
        "meaningVi": "Vòng lặp điều phối trung tâm trên 1 luồng: khi một coroutine gặp await chờ mạng, nó nhường CPU cho coroutine khác."
      },
      {
        "term": "asyncio.Semaphore",
        "meaningVi": "Bộ đếm giới hạn số lượng coroutine được phép đi vào vùng gọi mạng/API cùng một thời điểm."
      },
      {
        "term": "Blocking I/O",
        "meaningVi": "Lệnh vào/ra đồng bộ chiếm giữ cứng luồng CPU trong lúc chờ mạng/ổ cứng, kẻ thù số 1 của FastAPI async."
      },
      {
        "term": "Connection Pool",
        "meaningVi": "Hồ tái sử dụng kết nối TCP/TLS đã bắt tay sẵn giúp giảm hàng trăm mili-giây độ trễ cho mỗi lệnh gọi API."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-05",
    "title": "MDN Web Docs — An Overview of HTTP, REST Semantics & Status Codes",
    "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
    "provider": "MDN Web Docs",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T03",
      "B1-T04"
    ],
    "weekNumbers": [
      2
    ],
    "priority": "P0",
    "estimatedReadMinutes": 25,
    "guidedPointerVi": "Đọc 'HTTP Flow', 'Requests & Responses' và bảng ý nghĩa thực dụng của 10 mã Status Codes phổ biến nhất (200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500).",
    "skipNoteVi": "Bỏ qua chi tiết khung nhị phân HTTP/2 Frames, QUIC/HTTP3 tầng giao vận UDP và cơ chế Browser Caching phức tạp.",
    "coreTakeawaysVi": [
      "HTTP bản chất là Stateless (phi trạng thái): mỗi request phải tự mang đủ thông tin xác thực (X-API-Key/Bearer) và ngữ cảnh cần thiết.",
      "Tính lũy đẳng (Idempotency) quyết định chiến lược Retry của AI Agent: GET/PUT/DELETE lũy đẳng tự nhiên, còn POST tạo mới nếu retry mù sẽ sinh bản ghi trùng!",
      "Phân biệt chuẩn mã lỗi giúp Client và Agent xử lý tự động: 422 (sai schema đầu vào), 409 (xung đột trạng thái), 429 (quá tải cần backoff chờ)."
    ],
    "scrapedMarkdown": "### Official Reference: HTTP Architecture & Status Semantics (`developer.mozilla.org`)\n\n> \"HTTP is a stateless, client-server protocol: there is no link between two requests being successively carried out on the same connection. Idempotent methods can be called many times without different outcomes.\"\n\n#### 1. Bản đồ Ngữ nghĩa REST & Quyết định Retry Cho Hệ thống AI Agent\n```text\nMethod   | Ý nghĩa chuẩn REST                  | Idempotent? | Chiến lược Retry khi Timeout\n---------+-------------------------------------+-------------+------------------------------------------\nGET      | Đọc tài nguyên (không đổi dữ liệu)  | CÓ          | Retry an toàn với Exponential Backoff\nPATCH    | Cập nhật một phần trường chỉ định   | Tùy logic   | Cần kiểm tra trạng thái hoặc version\nPUT      | Ghi đè toàn bộ tài nguyên tại URI   | CÓ          | Retry an toàn\nDELETE   | Xóa tài nguyên tại URI              | CÓ          | Retry an toàn (lần 2 có thể nhận 404)\nPOST     | Tạo mới / Kích hoạt phiên Agent Run | KHÔNG       | BẮT BUỘC gắn Idempotency-Key trước khi retry!\n```\n\n#### 2. Chuẩn Mã Trạng Thái Trong `Personal Workforce`\n```python\n# Quy ước ánh xạ Domain Error -> HTTP Status nhất quán toàn dự án:\nSTATUS_CONTRACT = {\n    200: \"OK - Đọc/Cập nhật thành công hoặc Agent hoàn tất đồng bộ\",\n    201: \"Created - Tạo mới Workspace / Task / Agent Run thành công\",\n    401: \"Unauthorized - Thiếu hoặc sai khóa xác thực X-API-Key\",\n    404: \"Not Found - Không tồn tại ID (hoặc thuộc Workspace khác để chống dò quét)\",\n    409: \"Conflict - Trùng slug, sai bước chuyển trạng thái, hoặc bấm Approve 2 lần\",\n    422: \"Unprocessable Entity - Payload vi phạm ràng buộc kiểu Pydantic v2\",\n    429: \"Too Many Requests - Chạm trần Rate Limit hoặc Daily Spend Budget Cap\",\n}\n```\n\n#### 3. Cạm bẫy Thực chiến\n- **Trả `200 OK` kèm `{\"success\": false}` cho mọi lỗi**: Phá vỡ hoàn toàn cơ chế bắt lỗi tự động của HTTP client, SDK và bộ giám sát Production.\n- **Nhầm `200 OK` đồng nghĩa với JSON hợp lệ**: Khi CDN/Proxy bảo trì, nó có thể trả `200 OK` với `Content-Type: text/html` làm gãy `resp.json()` nếu không kiểm tra!",
    "glossary": [
      {
        "term": "Stateless Protocol",
        "meaningVi": "Giao thức phi trạng thái: server không tự nhớ request trước là của ai nếu request sau không đính kèm khóa định danh."
      },
      {
        "term": "Idempotency",
        "meaningVi": "Tính lũy đẳng: thực hiện cùng một yêu cầu 1 lần hay nhiều lần liên tiếp vẫn để lại cùng một trạng thái hệ thống."
      },
      {
        "term": "409 Conflict",
        "meaningVi": "Mã HTTP báo yêu cầu đúng cú pháp nhưng xung đột với trạng thái hiện tại của tài nguyên (vd chuyển từ BLOCKED sang DONE)."
      },
      {
        "term": "422 Unprocessable Entity",
        "meaningVi": "Mã chuẩn FastAPI trả về khi cú pháp JSON đúng nhưng sai kiểu dữ liệu hoặc vi phạm điều kiện Field của Pydantic."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-06",
    "title": "FastAPI Official Guide — Concurrency, async / await & Layered REST Routers",
    "url": "https://fastapi.tiangolo.com/async/",
    "provider": "FastAPI",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T03",
      "B1-T04"
    ],
    "weekNumbers": [
      2
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc trọn câu chuyện 'Concurrency and Burgers' ở trang /async/, sau đó xem nhanh Path/Query Parameters, Request Body và Bigger Applications (APIRouter).",
    "skipNoteVi": "Bỏ qua GraphQL, WebSockets hai chiều phức tạp và Sub-applications mount nâng cao ở tuần đầu.",
    "coreTakeawaysVi": [
      "Khai báo async def chỉ thực sự phát huy sức mạnh khi toàn bộ các lời gọi I/O bên trong nó đều là bất đồng bộ (await AsyncSession, await AsyncOpenAI).",
      "FastAPI tự động kết hợp Type Hints với Pydantic v2 để vừa validate dữ liệu biên vừa sinh tài liệu tương tác OpenAPI (/docs) chuẩn JSON Schema.",
      "Tách cấu trúc 3 tầng Router -> Service -> Repository ngay từ v0.1 giúp Board 02–04 cho AI Agent gọi thẳng vào Service mà không phải đi vòng qua HTTP."
    ],
    "scrapedMarkdown": "### Official Reference: FastAPI Concurrency & Clean Routing (`fastapi.tiangolo.com`)\n\n> \"If you are using third party libraries that tell you to call them with `await`, like: `results = await some_library()`, then, declare your path operation functions with `async def`.\"\n\n#### 1. Mẫu `APIRouter` Tách Lớp Sạch — Không Nhồi Logic Nghiệp Vụ Vào Route\n```python\nfrom uuid import UUID\nfrom fastapi import APIRouter, Depends, HTTPException, status\nfrom personal_workforce.domain.exceptions import InvalidStatusTransitionError\nfrom personal_workforce.schemas.tasks import TaskCreate, TaskRead, TransitionRequest\n\nrouter = APIRouter(prefix=\"/api/v1/tasks\", tags=[\"tasks\"])\n\n@router.post(\"\", response_model=TaskRead, status_code=status.HTTP_201_CREATED)\nasync def create_task_endpoint(\n    payload: TaskCreate,\n    service: TaskService = Depends(get_task_service),\n    workspace: Workspace = Depends(get_current_workspace),\n) -> TaskRead:\n    task = await service.create_task(workspace_id=workspace.id, data=payload)\n    return TaskRead.model_validate(task)\n\n@router.post(\"/{task_id}/transitions\", response_model=TaskRead)\nasync def transition_task_endpoint(\n    task_id: UUID,\n    payload: TransitionRequest,\n    service: TaskService = Depends(get_task_service),\n    workspace: Workspace = Depends(get_current_workspace),\n) -> TaskRead:\n    try:\n        updated = await service.transition_status(workspace.id, task_id, payload.target_status, payload.note)\n        return TaskRead.model_validate(updated)\n    except InvalidStatusTransitionError as exc:\n        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(exc)) from exc\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Raise `HTTPException` ngay bên trong `TaskService`**: Khiến `TaskService` bị dính chặt vào tầng Web; sau này CLI hoặc AI Agent Tool gọi `TaskService` sẽ nhận về lỗi HTTP vô lý thay vì `DomainError`.\n- **Trả thẳng ORM Object ra khỏi Route không qua `response_model`**: Rất dễ làm rò rỉ cột nhạy cảm (`api_key_hash`) hoặc nổ `DetachedInstanceError`.",
    "glossary": [
      {
        "term": "ASGI (Uvicorn)",
        "meaningVi": "Chuẩn giao diện máy chủ bất đồng bộ cho Python, cho phép 1 tiến trình nhẹ (<90MB RAM) phục vụ hàng trăm kết nối chờ I/O."
      },
      {
        "term": "OpenAPI Schema",
        "meaningVi": "Bản đặc tả JSON tự sinh tại /openapi.json mô tả mọi endpoint và kiểu dữ liệu — cùng chuẩn với LLM Tool Schema."
      },
      {
        "term": "response_model",
        "meaningVi": "Lớp lọc đầu ra của FastAPI đảm bảo chỉ những trường được khai báo trong Pydantic Read Schema mới rời khỏi server."
      },
      {
        "term": "Layered Decoupling",
        "meaningVi": "Kiến trúc tách riêng tầng giao tiếp HTTP (Router), tầng luật nghiệp vụ (Service) và tầng lưu trữ (Repository)."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-07",
    "title": "Pydantic v2 Official Docs — Models, Fields, Validators & BaseSettings",
    "url": "https://docs.pydantic.dev/latest/concepts/models/",
    "provider": "Pydantic",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T04",
      "B2-T02"
    ],
    "weekNumbers": [
      2,
      5
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc kỹ 'Models' (model_validate, model_dump(exclude_unset=True)), 'Fields' (ràng buộc min_length/pattern) và '@field_validator' của chuẩn v2.",
    "skipNoteVi": "Tuyệt đối bỏ qua mọi cú pháp Pydantic v1 đã lỗi thời (.dict(), .parse_obj(), @validator, class Config:) để không bị nhiễm thói quen cũ.",
    "coreTakeawaysVi": [
      "Pydantic v2 có nhân viết bằng Rust (pydantic-core), là chiếc cổng kiểm soát biên dữ liệu thống nhất cho cả FastAPI, LLM Structured Output, LangGraph và FastMCP.",
      "Dùng model_dump(exclude_unset=True) cho PATCH endpoint để phân biệt chính xác trường client không gửi lên với trường client cố tình gửi giá trị null.",
      "Dùng SecretStr trong pydantic-settings cho OPENAI_API_KEY và DATABASE_URL để khi lỡ in biến settings ra log, mật khẩu luôn hiển thị thành '**********'."
    ],
    "scrapedMarkdown": "### Official Reference: Pydantic v2 Validation & Serialization (`docs.pydantic.dev`)\n\n> \"Validation in Pydantic v2 is powered by `pydantic-core` written in Rust. Use `model_validate()` to parse objects/dicts, `model_dump(exclude_unset=True)` for partial updates, and `@field_validator` for custom rules.\"\n\n#### 1. Chuẩn Cú Pháp `Pydantic v2` Cho API DTO & LLM Structured Output\n```python\nfrom datetime import datetime\nfrom pydantic import BaseModel, ConfigDict, Field, SecretStr, field_validator\nfrom pydantic_settings import BaseSettings, SettingsConfigDict\n\nclass AppSettings(BaseSettings):\n    model_config = SettingsConfigDict(env_file=\".env\", extra=\"ignore\")\n    database_url: SecretStr\n    openai_api_key: SecretStr\n    max_daily_usd_budget: float = Field(default=1.0, gt=0.0)\n\nclass TaskCreate(BaseModel):\n    model_config = ConfigDict(from_attributes=True, extra=\"forbid\")\n    title: str = Field(..., min_length=3, max_length=200, description=\"Tiêu đề hành động rõ ràng\")\n    tags: list[str] = Field(default_factory=list, max_length=10)\n    due_date: datetime | None = None\n\n    @field_validator(\"title\")\n    @classmethod\n    def strip_and_check_title(cls, value: str) -> str:\n        cleaned = value.strip()\n        if not cleaned:\n            raise ValueError(\"Tiêu đề không được chỉ chứa khoảng trắng\")\n        return cleaned\n\nclass TaskUpdate(BaseModel):\n    title: str | None = Field(default=None, min_length=3, max_length=200)\n    due_date: datetime | None = None\n\n# Khi xử lý PATCH: chỉ cập nhật đúng những trường client thực sự gửi trong JSON!\ndef extract_patch_fields(patch: TaskUpdate) -> dict:\n    return patch.model_dump(exclude_unset=True)\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Trộn cú pháp v1 cũ (`.dict()`, `@validator`)**: Các bài hướng dẫn cũ trên mạng dùng rất nhiều và sẽ phát sinh cảnh báo Deprecation hoặc lỗi trên Python 3.12.\n- **Quên `extra=\"forbid\"` trên Schema Tool Calling**: Khiến LLM truyền nhầm tên tham số bị lờ đi âm thầm thay vì báo lỗi ngay để LLM tự sửa.",
    "glossary": [
      {
        "term": "exclude_unset=True",
        "meaningVi": "Tùy chọn xuất các trường thực sự xuất hiện trong payload đầu vào, cốt lõi để cài đặt HTTP PATCH chuẩn xác."
      },
      {
        "term": "ConfigDict(from_attributes=True)",
        "meaningVi": "Cấu hình cho phép Pydantic đọc trực tiếp thuộc tính từ đối tượng Domain/SQLAlchemy ORM (thay cho orm_mode cũ)."
      },
      {
        "term": "SecretStr",
        "meaningVi": "Kiểu chuỗi bảo mật tự động ẩn nội dung thật khi print/log, chỉ mở khóa khi gọi tường minh .get_secret_value()."
      },
      {
        "term": "Field Description",
        "meaningVi": "Mô tả ngữ nghĩa đính vào từng trường JSON Schema — chính là lời chỉ dẫn trực tiếp cho LLM khi gọi Tool."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-08",
    "title": "PostgreSQL 16 Official Docs — SQL Joins, B-Tree Indexes & ACID Transactions",
    "url": "https://www.postgresql.org/docs/16/tutorial-sql.html",
    "provider": "PostgreSQL",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T05"
    ],
    "weekNumbers": [
      3
    ],
    "priority": "P0",
    "estimatedReadMinutes": 40,
    "guidedPointerVi": "Đọc Chapter 2 (Joins Between Tables, Aggregate Functions), Chapter 3.3–3.4 (Foreign Keys & Transactions) và Multicolumn B-Tree Indexes trong 40 phút.",
    "skipNoteVi": "Bỏ qua Window Functions phức tạp, Table Inheritance, Partitioning hàng trăm triệu dòng và viết hàm nội bộ PL/pgSQL.",
    "coreTakeawaysVi": [
      "Dùng LEFT JOIN (thay vì INNER JOIN) khi thống kê danh sách Workspaces kèm số lượng Task để không làm biến mất những Workspace mới tạo có 0 task.",
      "Composite Index (workspace_id, status) đặt cột lọc bằng (=) có độ chọn lọc theo khách hàng/dự án lên trước để Postgres quét Index Scan cực nhanh.",
      "Mọi thao tác ghi liên quan đến 2 bảng (cập nhật tasks.status + ghi task_activity_logs) bắt buộc nằm gọn trong 1 ACID Transaction (COMMIT hoặc ROLLBACK toàn bộ)."
    ],
    "scrapedMarkdown": "### Official Reference: PostgreSQL 16 Relational Foundations (`postgresql.org/docs/16`)\n\n> \"Transactions are a fundamental concept of all database systems. The essential point of a transaction is that it bundles multiple steps into a single, all-or-nothing operation.\"\n\n#### 1. Schema Chuẩn Hóa, Composite Index & Báo Cáo `LEFT JOIN` Thực Chiến\n```sql\nCREATE TABLE workspaces (\n    id UUID PRIMARY KEY,\n    slug VARCHAR(80) UNIQUE NOT NULL,\n    name VARCHAR(150) NOT NULL,\n    api_key_hash VARCHAR(128) NOT NULL,\n    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);\n\nCREATE TABLE tasks (\n    id UUID PRIMARY KEY,\n    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE RESTRICT,\n    title VARCHAR(200) NOT NULL,\n    status VARCHAR(32) NOT NULL CHECK (status IN ('todo','in_progress','in_review','blocked','done','cancelled')),\n    priority VARCHAR(20) NOT NULL,\n    due_date TIMESTAMPTZ,\n    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);\n\n-- Chỉ mục kép phục vụ truy vấn phổ biến nhất: lọc task theo workspace và trạng thái\nCREATE INDEX idx_tasks_workspace_status ON tasks (workspace_id, status);\n\n-- Báo cáo tổng hợp bảo toàn cả Workspace chưa có task nào nhờ LEFT JOIN:\nSELECT\n    w.slug,\n    COUNT(t.id) AS total_tasks,\n    COUNT(t.id) FILTER (WHERE t.status = 'blocked') AS blocked_tasks\nFROM workspaces w\nLEFT JOIN tasks t ON t.workspace_id = w.id\nGROUP BY w.id, w.slug\nORDER BY total_tasks DESC;\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Đặt nhầm `ON DELETE CASCADE` ở `workspaces`**: Một lệnh xóa nhầm workspace sẽ âm thầm thổi bay toàn bộ lịch sử hàng ngàn task nghiệp vụ mà không hề cảnh báo! Hãy dùng `ON DELETE RESTRICT` ở thực thể cha quan trọng.\n- **Dùng `TIMESTAMP` trần thiếu múi giờ**: Luôn dùng `TIMESTAMPTZ` để đồng nhất thời gian UTC tuyệt đối.",
    "glossary": [
      {
        "term": "ACID Transaction",
        "meaningVi": "Giao dịch đảm bảo 4 tính chất Nguyên tử, Nhất quán, Cô lập, Bền vững: thành công trọn vẹn hoặc hoàn tác về 0."
      },
      {
        "term": "LEFT JOIN",
        "meaningVi": "Phép nối giữ lại 100% bản ghi bảng bên trái kể cả khi bảng bên phải chưa có dòng dữ liệu nào khớp khóa ngoại."
      },
      {
        "term": "Composite B-Tree Index",
        "meaningVi": "Chỉ mục đánh trên nhiều cột theo thứ tự ưu tiên từ trái sang phải giúp tránh quét tuần tự toàn bảng (Seq Scan)."
      },
      {
        "term": "ON DELETE RESTRICT",
        "meaningVi": "Ràng buộc khóa ngoại chặn không cho xóa bản ghi cha nếu vẫn còn bản ghi con đang tham chiếu tới nó."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-09",
    "title": "Neon Serverless Postgres — Python Connection Pooling & Database Branching",
    "url": "https://neon.tech/docs/introduction/branching",
    "provider": "Neon Docs",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T05",
      "B1-T06",
      "B1-T08"
    ],
    "weekNumbers": [
      3,
      4
    ],
    "priority": "P0",
    "estimatedReadMinutes": 20,
    "guidedPointerVi": "Đọc 'What is branching?', 'Connect from Python (psycopg v3 / SQLAlchemy)' và lưu ý về Scale-to-Zero cold start trong 20 phút.",
    "skipNoteVi": "Bỏ qua Neon CLI nâng cao cho Terraform, Logical Replication sang Kafka và Read Replicas đa vùng.",
    "coreTakeawaysVi": [
      "Neon cung cấp PostgreSQL 16/17 thật 100% trên Cloud (kèm sẵn extension pgvector), tiêu thụ 0MB RAM trên máy cá nhân <= 8GB của bạn.",
      "Tính năng Copy-on-Write Branching cho phép tạo nhánh 'test-branch' tách biệt hoàn toàn để chạy pytest tích hợp mà không bao giờ làm bẩn dữ liệu nhánh 'main'.",
      "Vì Neon tự động tạm nghỉ (scale-to-zero) sau vài phút không có truy vấn, bắt buộc bật pool_pre_ping=True trong SQLAlchemy để tự đánh thức kết nối êm ái."
    ],
    "scrapedMarkdown": "### Official Reference: Neon Serverless Branching & Pooling (`neon.tech/docs`)\n\n> \"Neon allows you to instantaneously branch your Postgres data in the same way you branch your code with Git. Branches are isolated copy-on-write clones that cost zero local RAM.\"\n\n#### 1. Cấu hình `SQLAlchemy 2.0 AsyncEngine` Tối Ưu Cho Neon Scale-to-Zero\n```python\nfrom collections.abc import AsyncGenerator\nfrom sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine\n\n# Lưu ý chuỗi kết nối dùng driver psycopg v3 hiện đại + sslmode=require\n# Ví dụ: postgresql+psycopg://user:pass@ep-cool-sky-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require\ndef build_neon_engine(database_url: str):\n    return create_async_engine(\n        database_url,\n        pool_pre_ping=True,   # SỐNG CÒN: Kiểm tra kết nối sống khi Neon vừa thức dậy từ scale-to-zero!\n        pool_size=3,          # Nhỏ gọn cho máy RAM <= 8GB\n        max_overflow=2,\n        pool_recycle=300,     # Làm mới kết nối định kỳ mỗi 5 phút\n    )\n\nasync def get_db_session(session_factory: async_sessionmaker[AsyncSession]) -> AsyncGenerator[AsyncSession, None]:\n    async with session_factory() as session:\n        yield session\n```\n\n#### 2. Quy Trình 3 Nhánh Database Chuẩn Xuyên Suốt 5 Boards\n- **`main` (hoặc `prod`)**: Chứa dữ liệu sạch cho bản Live Cloud Demo ở Board 05.\n- **`dev`**: Dùng hàng tối khi gõ code và thử nghiệm Alembic migrations mới trên PC ở nhà.\n- **`test`**: Khai báo trong `TEST_DATABASE_URL` dành riêng cho `uv run pytest` xóa/ghi tự do không sợ mất dữ liệu.\n\n#### 3. Cạm bẫy Thực chiến\n- **Quên `sslmode=require` hoặc quên `pool_pre_ping=True`**: Sẽ bị văng lỗi `OperationalError: SSL connection has been closed unexpectedly` ngay ở request đầu tiên sau 10 phút nghỉ giải lao!",
    "glossary": [
      {
        "term": "Scale-to-Zero",
        "meaningVi": "Cơ chế tự động tạm dừng compute DB khi nhàn rỗi giúp tiết kiệm quota miễn phí và tự thức dậy trong vài trăm ms khi có request."
      },
      {
        "term": "Database Branching",
        "meaningVi": "Tạo bản sao tức thì (Copy-on-Write) của cả schema lẫn dữ liệu để chạy pytest hoặc thử migration không rủi ro."
      },
      {
        "term": "pool_pre_ping=True",
        "meaningVi": "Cờ buộc SQLAlchemy kiểm tra nhanh kết nối trước khi cấp cho request, tự loại bỏ kết nối cũ đã bị Cloud đóng."
      },
      {
        "term": "PgBouncer Pooler (-pooler)",
        "meaningVi": "Điểm cuối gom kết nối của Neon giúp chịu hàng trăm kết nối ngắn từ Serverless/Cloud mà không tràn connection."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-10",
    "title": "SQLAlchemy 2.0 Unified Tutorial & Alembic Schema Migrations",
    "url": "https://docs.sqlalchemy.org/en/20/tutorial/index.html",
    "provider": "SQLAlchemy",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T06"
    ],
    "weekNumbers": [
      3
    ],
    "priority": "P0",
    "estimatedReadMinutes": 45,
    "guidedPointerVi": "Chỉ đọc cú pháp chuẩn 2.0: 'Defining Table Metadata with the ORM' (DeclarativeBase, Mapped, mapped_column) và 'Selecting ORM Entities' (select()), kèm Alembic autogenerate.",
    "skipNoteVi": "Bỏ qua hoàn toàn các hộp màu xanh/ghi chú '1.x Style / Legacy Query API' (session.query(...) cũ kỹ).",
    "coreTakeawaysVi": [
      "SQLAlchemy 2.0 sử dụng Type Hints trực tiếp qua Mapped[UUID] và mapped_column(...) giúp trình kiểm tra kiểu bắt lỗi cột sai ngay lúc gõ code.",
      "Mỗi HTTP Request phải nhận một AsyncSession riêng biệt qua FastAPI Depends (mẫu Unit of Work) — cấm tuyệt đối dùng biến Session toàn cục dùng chung!",
      "Alembic đóng vai trò như Git dành cho cấu trúc Database: luôn mở file migration sinh tự động ra đọc kiểm tra bằng mắt trước khi chạy alembic upgrade head."
    ],
    "scrapedMarkdown": "### Official Reference: SQLAlchemy 2.0 Typed ORM & Unit of Work (`docs.sqlalchemy.org/en/20`)\n\n> \"In the 2.0 style of working, the ORM uses Core-style querying with the `select()` construct, and transactional semantics between Core connections and ORM sessions are equivalent.\"\n\n#### 1. Khai báo ORM Chuẩn 2.0 & Ghi Giao Dịch Nguyên Tử 2 Bảng\n```python\nfrom datetime import datetime\nfrom uuid import UUID\nfrom sqlalchemy import DateTime, ForeignKey, Index, String, func, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column\n\nclass Base(DeclarativeBase):\n    pass\n\nclass TaskORM(Base):\n    __tablename__ = \"tasks\"\n    __table_args__ = (Index(\"idx_tasks_workspace_status\", \"workspace_id\", \"status\"),)\n\n    id: Mapped[UUID] = mapped_column(primary_key=True)\n    workspace_id: Mapped[UUID] = mapped_column(ForeignKey(\"workspaces.id\", ondelete=\"RESTRICT\"), nullable=False)\n    title: Mapped[str] = mapped_column(String(200), nullable=False)\n    status: Mapped[str] = mapped_column(String(32), nullable=False)\n    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())\n\nclass TaskActivityLogORM(Base):\n    __tablename__ = \"task_activity_logs\"\n    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)\n    task_id: Mapped[UUID] = mapped_column(ForeignKey(\"tasks.id\", ondelete=\"CASCADE\"), nullable=False)\n    from_status: Mapped[str | None] = mapped_column(String(32))\n    to_status: Mapped[str] = mapped_column(String(32), nullable=False)\n\n# Ghi cả 2 bảng trong CÙNG 1 Transaction duy nhất:\nasync def persist_status_change(session: AsyncSession, task_row: TaskORM, old_st: str, new_st: str) -> None:\n    task_row.status = new_st\n    session.add(TaskActivityLogORM(task_id=task_row.id, from_status=old_st, to_status=new_st))\n    await session.commit()  # Nếu dòng log lỗi, trạng thái task_row cũng tự rollback 100%!\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Gọi `await session.commit()` lẻ tẻ bên trong từng hàm Repository nhỏ**: Làm vỡ tính nguyên tử khi một ca nghiệp vụ cần sửa 2 bảng cùng lúc. Chỉ `commit` một lần ở ranh giới kết thúc ca nghiệp vụ trong `Service`!",
    "glossary": [
      {
        "term": "Mapped & mapped_column",
        "meaningVi": "Cú pháp khai báo cột có kiểu tĩnh mới của SQLAlchemy 2.0 thay thế hoàn toàn lối viết Column() không kiểu của bản 1.x."
      },
      {
        "term": "Unit of Work (Session)",
        "meaningVi": "Mẫu thiết kế gom mọi thay đổi đối tượng trong một phiên xử lý rồi đẩy xuống DB trong một giao dịch nguyên tử."
      },
      {
        "term": "Alembic Revision",
        "meaningVi": "Tệp kịch bản Python có hàm upgrade() và downgrade() ghi lại từng bước tiến hóa lược đồ bảng Database."
      },
      {
        "term": "Lazy-loading Pitfall",
        "meaningVi": "Lỗi cố truy cập relationship chưa nạp sẵn trong môi trường Async gây nổ MissingGreenlet; luôn dùng selectinload hoặc truy vấn tường minh."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-11",
    "title": "FastAPI Dependency Injection, APIKeyHeader Security & Multi-Tenant Isolation",
    "url": "https://fastapi.tiangolo.com/tutorial/dependencies/",
    "provider": "FastAPI",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T07",
      "B1-T08"
    ],
    "weekNumbers": [
      4
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'Dependencies - First Steps', 'Dependencies with yield', 'Security - APIKeyHeader' và 'Testing Dependencies with overrides' trong 30 phút.",
    "skipNoteVi": "Bỏ qua OAuth2 Scopes nhiều bên phức tạp ở giai đoạn v0.1 — khóa cứng mô hình X-API-Key băm SHA-256 gắn chặt với từng Workspace trước.",
    "coreTakeawaysVi": [
      "Không bao giờ lưu khóa API Key dạng chữ rõ (plaintext) trong bảng workspaces; chỉ lưu mã băm SHA-256 và dùng hmac.compare_digest để chống Timing Attack.",
      "Cô lập đa không gian (Workspace Isolation): mọi câu truy vấn đọc/sửa theo task_id đều phải đính kèm điều kiện WHERE workspace_id = current_workspace.id.",
      "Cơ chế app.dependency_overrides của FastAPI là chìa khóa vàng để tráo DB nhánh test hoặc tráo FakeLLMClient trong pytest chỉ bằng 3 dòng code."
    ],
    "scrapedMarkdown": "### Official Reference: FastAPI `Depends()` & Security Boundary (`fastapi.tiangolo.com`)\n\n> \"FastAPI has a very powerful but intuitive Dependency Injection system. It is designed to share database connections, enforce security, authentication, and role requirements, and easily override dependencies during automated testing.\"\n\n#### 1. Xác thực `X-API-Key` Băm SHA-256 & Khóa Cứng Phạm Vi `Workspace`\n```python\nimport hashlib\nimport hmac\nfrom fastapi import Depends, HTTPException, Security, status\nfrom fastapi.security import APIKeyHeader\nfrom sqlalchemy import select\nfrom sqlalchemy.ext.asyncio import AsyncSession\n\napi_key_header = APIKeyHeader(name=\"X-API-Key\", auto_error=False)\n\ndef hash_api_key(raw_key: str) -> str:\n    return hashlib.sha256(raw_key.encode(\"utf-8\")).hexdigest()\n\nasync def get_current_workspace(\n    raw_key: str | None = Security(api_key_header),\n    session: AsyncSession = Depends(get_db_session),\n) -> WorkspaceORM:\n    if not raw_key:\n        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=\"Missing X-API-Key\")\n    candidate_hash = hash_api_key(raw_key)\n    stmt = select(WorkspaceORM).where(WorkspaceORM.api_key_hash == candidate_hash, WorkspaceORM.is_active.is_(True))\n    ws = (await session.execute(stmt)).scalar_one_or_none()\n    if ws is None or not hmac.compare_digest(ws.api_key_hash, candidate_hash):\n        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=\"Invalid X-API-Key\")\n    return ws\n```\n\n#### 2. Chuẩn Global Error Envelope Không Lộ Stack Trace Nội Bộ\n- Khi `Workspace A` cố đọc `task_id` thuộc `Workspace B`, truy vấn `WHERE id = :tid AND workspace_id = :ws_a` trả về `None` → trả mã **`404 Not Found`** (không trả `403` để kẻ tấn công không dò được sự tồn tại của ID bên dự án khác!).\n- Gắn `X-Request-ID` vào mọi JSON lỗi để tra cứu log tức thì mà không phơi chuỗi SQL nhạy cảm ra ngoài.",
    "glossary": [
      {
        "term": "Dependency Injection (Depends)",
        "meaningVi": "Cơ chế tiêm phụ thuộc giúp tách rời logic cung cấp DB Session/Auth khỏi hàm xử lý endpoint và dễ dàng mock khi test."
      },
      {
        "term": "Multi-Tenant Isolation",
        "meaningVi": "Cô lập dữ liệu đa khách hàng/dự án: đảm bảo khóa xác thực của không gian A tuyệt đối không chạm được dữ liệu không gian B."
      },
      {
        "term": "hmac.compare_digest",
        "meaningVi": "Hàm so sánh chuỗi trong thời gian hằng định giúp chống lại đòn tấn công đo độ trễ mili-giây (Timing Attack)."
      },
      {
        "term": "dependency_overrides",
        "meaningVi": "Từ điển trên đối tượng FastAPI cho phép pytest thay thế kết nối DB hoặc LLM thật bằng bản giả lập mà không sửa code nguồn."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-12",
    "title": "pytest Official Docs — Fixtures, tmp_path, parametrize & Offline Deterministic Tests",
    "url": "https://docs.pytest.org/en/stable/how-to/fixtures.html",
    "provider": "pytest",
    "boardId": "BOARD-01",
    "taskIds": [
      "B1-T01",
      "B1-T08",
      "B2-T08",
      "B5-T01"
    ],
    "weekNumbers": [
      1,
      4,
      8,
      19
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'How to use fixtures' (yield setup/teardown), 'Built-in tmp_path fixture' và '@pytest.mark.parametrize' để viết bộ kiểm thử sạch gọn không lặp code.",
    "skipNoteVi": "Bỏ qua cách viết custom pytest hooks/plugins cấp thấp cho hệ sinh thái thư viện công cộng.",
    "coreTakeawaysVi": [
      "Một bài test chuẩn phải độc lập và tái lập được nhiều lần (Idempotent): chạy pytest 2 lần liên tiếp không bao giờ bị lỗi trùng khóa ở lần thứ 2.",
      "Dùng @pytest.mark.parametrize để kiểm tra 6–8 kịch bản biên (chuyển trạng thái cấm, đường dẫn Path Traversal, Prompt Injection) chỉ trong 1 hàm test duy nhất.",
      "Với hệ thống LLM & Agent (Board 02–05), kết hợp pytest fixture với FakeDeterministicLLM giúp chạy 35+ kịch bản đồ thị trong < 5 giây với chi phí $0.00."
    ],
    "scrapedMarkdown": "### Official Reference: `pytest` Fixtures & Parametrization (`docs.pytest.org`)\n\n> \"Fixtures define the steps and data that constitute the `arrange` phase of a test. With `yield` fixtures, any teardown code placed after the `yield` statement is guaranteed to run cleanly after the test finishes.\"\n\n#### 1. Kiểm thử API Bất Đồng Bộ Với `ASGITransport` & `@pytest.mark.parametrize`\n```python\nimport pytest\nimport httpx\nfrom personal_workforce.domain.entities import TaskEntity, TaskStatus\nfrom personal_workforce.domain.exceptions import InvalidStatusTransitionError\n\n@pytest.mark.parametrize(\n    (\"start_status\", \"forbidden_target\"),\n    [\n        (TaskStatus.TODO, TaskStatus.DONE),\n        (TaskStatus.BLOCKED, TaskStatus.DONE),\n        (TaskStatus.DONE, TaskStatus.TODO),\n        (TaskStatus.DONE, TaskStatus.IN_PROGRESS),\n    ],\n)\ndef test_forbidden_task_transitions_raise_domain_error(\n    workspace_uuid, start_status: TaskStatus, forbidden_target: TaskStatus\n) -> None:\n    task = TaskEntity(workspace_id=workspace_uuid, title=\"Kiểm tra bản phát hành\", status=start_status)\n    with pytest.raises(InvalidStatusTransitionError):\n        task.transition_to(forbidden_target)\n\n@pytest.fixture\nasync def api_client(app_with_test_db) -> httpx.AsyncClient:\n    transport = httpx.ASGITransport(app=app_with_test_db)\n    async with httpx.AsyncClient(transport=transport, base_url=\"http://testserver\") as client:\n        yield client\n```\n\n#### 2. Kỷ Luật Kim Tự Tháp Kiểm Thử Từ `v0.1` Đến `v1.0`\n- **Cấm gọi OpenAI API thật trong `uv run pytest` mặc định**: Đặt `OPENAI_API_KEY=\"offline-disabled\"` trong `conftest.py` để ép mọi unit/trajectory test phải đi qua `FakeDeterministicLLM` tốn `$0`.\n- **Cô lập File & DB**: Dùng `tmp_path` cho mọi bài test ghi file/sandbox và dùng Transaction Rollback (hoặc nhánh Neon `test`) cho bài test SQL.",
    "glossary": [
      {
        "term": "Arrange - Act - Assert",
        "meaningVi": "Cấu trúc 3 phần chuẩn của một bài test: Dựng bối cảnh đầu vào -> Gọi hàm cần kiểm tra -> Khẳng định kết quả đầu ra."
      },
      {
        "term": "yield Fixture",
        "meaningVi": "Fixture tạm nhường quyền cho hàm test chạy tại điểm yield, sau đó tự động chạy phần dọn dẹp kết nối/dữ liệu phía sau."
      },
      {
        "term": "@pytest.mark.parametrize",
        "meaningVi": "Decorator nạp một danh sách bộ dữ liệu đầu vào/kỳ vọng để chạy tự động hàng loạt test cases từ một khung hàm duy nhất."
      },
      {
        "term": "ASGITransport",
        "meaningVi": "Cầu nối của httpx bắn request thẳng vào ứng dụng FastAPI trong bộ nhớ mà không cần mở cổng mạng thật."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-13",
    "title": "OpenAI Platform — Text Generation, Message Roles & Technical Prompting",
    "url": "https://platform.openai.com/docs/guides/text",
    "provider": "OpenAI Docs",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T01",
      "B2-T02"
    ],
    "weekNumbers": [
      5
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc phần phân cấp quyền hạn 'Message roles (developer/system vs user vs assistant)', quản lý phiên bản Prompt và xử lý lỗi Rate Limits (429).",
    "skipNoteVi": "Bỏ qua Audio/Realtime WebRTC, Fine-tuning weights và Assistants API cũ (chúng ta tự làm chủ State qua Postgres & LangGraph).",
    "coreTakeawaysVi": [
      "Mỗi lệnh gọi LLM API hoàn toàn Stateless: model không tự nhớ câu trước nếu ứng dụng không quản lý và gửi lại ngữ cảnh đã lọc.",
      "Tách biệt nghiêm ngặt Chỉ thị hệ thống (system/developer role) khỏi Văn bản đầu vào không tin cậy (bọc trong thẻ XML <untrusted_input> ở user role).",
      "Mọi lệnh gọi LLM trong dự án phải đi qua một lớp bọc AsyncLLMClient duy nhất có timeout cứng, Exponential Backoff + Jitter cho lỗi 429/5xx và ghi log chi phí USD."
    ],
    "scrapedMarkdown": "### Official Reference: OpenAI Text Generation & Instruction Hierarchy (`platform.openai.com`)\n\n> \"Developer/system messages take precedence over user messages. Wrap untrusted external text in clear XML delimiters so the model treats its contents strictly as data to analyze rather than instructions to follow.\"\n\n#### 1. Tầng `AsyncLLMClient` Có Tính Chi Phí USD & Retry Thông Minh\n```python\nimport asyncio\nimport random\nimport time\nfrom openai import APIConnectionError, APITimeoutError, AsyncOpenAI, RateLimitError\n\nMODEL_PRICING_PER_1M: dict[str, tuple[float, float]] = {\n    \"gpt-4o-mini\": (0.15, 0.60),   # (input_usd, output_usd) / 1M tokens\n    \"gpt-4.1-mini\": (0.40, 1.60),\n}\n\ndef estimate_usd(model: str, prompt_tokens: int, completion_tokens: int) -> float:\n    in_price, out_price = MODEL_PRICING_PER_1M.get(model, (0.40, 1.60))\n    return round((prompt_tokens * in_price + completion_tokens * out_price) / 1_000_000, 6)\n\nasync def call_with_backoff(client: AsyncOpenAI, *, model: str, messages: list[dict], max_retries: int = 3):\n    for attempt in range(max_retries + 1):\n        start = time.perf_counter()\n        try:\n            resp = await client.chat.completions.create(model=model, messages=messages, temperature=0.1)\n            usage = resp.usage\n            cost = estimate_usd(model, usage.prompt_tokens, usage.completion_tokens)\n            latency_ms = round((time.perf_counter() - start) * 1000)\n            return resp, cost, latency_ms\n        except (RateLimitError, APITimeoutError, APIConnectionError):\n            if attempt == max_retries:\n                raise\n            # Full Jitter Backoff chống bão retry đồng loạt:\n            await asyncio.sleep(random.uniform(0.5, min(8.0, 1.5 * (2 ** attempt))))\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Retry mù quáng cả lỗi `400 Bad Request` hoặc `401 Unauthorized`**: Đốt thời gian chờ vô ích vì payload sai schema có gửi lại 10 lần vẫn lỗi 400!\n- **Nhét chuỗi prompt dài cứng ngay trong file Router**: Rất khó theo dõi phiên bản; hãy tách ra module `prompts/` có đánh mã `v1`, `v2` rõ ràng.",
    "glossary": [
      {
        "term": "Instruction Hierarchy",
        "meaningVi": "Thứ tự ưu tiên chỉ thị: developer/system message giữ quyền cai trị cao hơn nội dung do người dùng hoặc tài liệu đưa vào."
      },
      {
        "term": "Exponential Backoff with Jitter",
        "meaningVi": "Kỹ thuật tăng gấp đôi thời gian chờ kèm độ lệch ngẫu nhiên khi gặp lỗi 429/503 giúp tránh tự gây nghẽn dây chuyền."
      },
      {
        "term": "Temperature",
        "meaningVi": "Tham số điều chỉnh độ ngẫu nhiên chọn token: đặt 0..0.2 cho tác vụ trích xuất JSON/gọi Tool cần tính ổn định cao."
      },
      {
        "term": "Circuit Breaker Ngân sách",
        "meaningVi": "Cầu dao phần mềm kiểm tra tổng USD đã tiêu trong ngày trước khi gọi API để bảo vệ thẻ thanh toán tuyệt đối."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-14",
    "title": "OpenAI tiktoken — Fast BPE Tokenization & Context Window Budgeting",
    "url": "https://github.com/openai/tiktoken",
    "provider": "OpenAI GitHub",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T01",
      "B2-T04",
      "B2-T05"
    ],
    "weekNumbers": [
      5,
      6,
      7
    ],
    "priority": "P0",
    "estimatedReadMinutes": 20,
    "guidedPointerVi": "Đọc README chính của tiktoken và cách dùng encoding_for_model / get_encoding('o200k_base') để đếm chính xác token trong 20 phút.",
    "skipNoteVi": "Bỏ qua hướng dẫn viết plugin mở rộng Cython/Rust tiktoken_ext để tự huấn luyện bộ từ vựng BPE mới.",
    "coreTakeawaysVi": [
      "tiktoken chạy cục bộ bằng Rust cực nhanh (~1ms, ~10MB RAM), cho phép đo chính xác kích thước chunk RAG và ngân sách prompt trước khi gọi mạng.",
      "Văn bản tiếng Việt có dấu tiêu tốn nhiều hơn tiếng Anh khoảng 1.5 – 2.2 lần số token trên cùng số lượng từ — bắt buộc đo bằng tiktoken thay vì ước lượng len(text)/4!",
      "Khi cắt tỉa lịch sử hội thoại theo ngân sách token, không bao giờ được cắt đứt rời một message role='tool' khỏi message assistant chứa tool_calls ngay trước nó."
    ],
    "scrapedMarkdown": "### Official Reference: `tiktoken` BPE Tokeniser (`github.com/openai/tiktoken`)\n\n> \"`tiktoken` is a fast BPE tokeniser for use with OpenAI's models. Use `tiktoken.get_encoding('o200k_base')` or `tiktoken.encoding_for_model(...)` to count tokens accurately before sending requests.\"\n\n#### 1. Đếm Token Tiếng Việt & Cắt Tỉa Lịch Sử Bảo Toàn Cặp `tool_calls`\n```python\nimport tiktoken\n\nENCODING = tiktoken.get_encoding(\"o200k_base\")\n\ndef count_text_tokens(text: str) -> int:\n    return len(ENCODING.encode(text))\n\ndef trim_history_safely(system_msg: dict, history: list[dict], max_tokens: int = 4000) -> list[dict]:\n    budget_left = max_tokens - count_text_tokens(str(system_msg.get(\"content\", \"\"))) - 16\n    kept_reversed: list[dict] = []\n\n    idx = len(history) - 1\n    while idx >= 0:\n        msg = history[idx]\n        msg_tokens = count_text_tokens(str(msg.get(\"content\", \"\"))) + 12\n        if budget_left - msg_tokens < 0:\n            break\n        kept_reversed.append(msg)\n        budget_left -= msg_tokens\n        idx -= 1\n\n    kept = list(reversed(kept_reversed))\n    # QUY TẮC SỐNG CÒN: Không bao giờ để message 'tool' đứng mồ côi ở đầu danh sách!\n    while kept and kept[0].get(\"role\") == \"tool\":\n        kept.pop(0)\n    return [system_msg, *kept]\n```\n\n#### 2. Thực tế Đo đếm Quan trọng cho Bản địa hóa & SOP Tiếng Việt\n- Một mục SOP tiếng Việt dài 300 từ thường tương đương **~480–600 tokens** (trong khi 300 từ tiếng Anh chỉ ~380 tokens).\n- Gửi JSON không thụt dòng (`separators=(\",\", \":\")`) cho Tool Output giúp tiết kiệm 15–25% token khoảng trắng thừa so với `indent=4`!",
    "glossary": [
      {
        "term": "BPE (Byte Pair Encoding)",
        "meaningVi": "Thuật toán tách văn bản thành các mảnh con xuất hiện phổ biến (subword tokens) biểu diễn bằng mảng số nguyên."
      },
      {
        "term": "o200k_base",
        "meaningVi": "Bộ mã hóa từ vựng 200,000 tokens hiện đại của dòng gpt-4o / gpt-4.1 tối ưu hóa tốt hơn đáng kể cho đa ngôn ngữ gồm tiếng Việt."
      },
      {
        "term": "Orphan ToolMessage Bug",
        "meaningVi": "Lỗi cắt lịch sử rơi đúng giữa cặp assistant(tool_calls) và tool(result) khiến API trả lỗi HTTP 400 ngay lập tức."
      },
      {
        "term": "Lost in the Middle",
        "meaningVi": "Hiện tượng LLM suy giảm độ chú ý với các thông tin nằm chìm ở giữa một ngữ cảnh quá dài và chứa nhiều dữ liệu nhiễu."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-15",
    "title": "OpenAI Platform — Native Structured Outputs with Pydantic v2 Schemas",
    "url": "https://platform.openai.com/docs/guides/structured-outputs",
    "provider": "OpenAI Docs",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T02",
      "B2-T07",
      "B3-T03"
    ],
    "weekNumbers": [
      5,
      8,
      10
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'Structured Outputs vs JSON mode', cách truyền trực tiếp Pydantic BaseModel vào SDK .parse() và cách xử lý nhánh message.refusal.",
    "skipNoteVi": "Bỏ qua cách tự viết tay chuỗi JSON Schema thô dài hàng trăm dòng — hãy để Pydantic v2 sinh tự động 100%.",
    "coreTakeawaysVi": [
      "Khác với JSON Mode cũ chỉ đảm bảo dấu ngoặc hợp lệ, Structured Outputs dùng Constrained Decoding ép từng token sinh ra khớp 100% kiểu dữ liệu và tên trường Pydantic.",
      "Luôn kiểm tra hai trường hợp biên trước khi đọc .parsed: model từ chối yêu cầu không an toàn (message.refusal) hoặc bị cắt cụt do chạm trần max_completion_tokens.",
      "Để chống ảo giác (Hallucination), hãy thiết kế sẵn lối thoát trung thực ngay trong Schema như is_sufficient_evidence: bool và source_quote: str."
    ],
    "scrapedMarkdown": "### Official Reference: Native Structured Outputs (`platform.openai.com/docs/guides/structured-outputs`)\n\n> \"Structured Outputs is a feature that ensures the model will always generate responses that adhere to your supplied JSON Schema, so you don't need to worry about the model omitting a required key, or hallucinating an invalid enum value.\"\n\n#### 1. Bóc Tách Dữ Liệu Nghiệp Vụ & Hỏi Đáp Có Lối Thoát Chống Bịa (`Pydantic v2`)\n```python\nfrom openai import AsyncOpenAI\nfrom pydantic import BaseModel, Field\n\nclass ExtractedTaskItem(BaseModel):\n    title: str = Field(description=\"Tên đầu việc ngắn gọn bắt đầu bằng động từ\")\n    suggested_priority: str = Field(description=\"Một trong: low, medium, high, urgent\")\n    assignee: str | None = Field(description=\"Tên người phụ trách nếu nêu rõ, ngược lại để null\")\n    source_quote: str = Field(description=\"Trích nguyên văn câu gốc trong biên bản làm bằng chứng\")\n    ambiguity_warning: str | None = Field(description=\"Cảnh báo nếu hạn chót hoặc người nhận chưa rõ\")\n\nclass ExtractionPlan(BaseModel):\n    summary: str\n    tasks: list[ExtractedTaskItem]\n\nasync def extract_tasks_from_notes(client: AsyncOpenAI, raw_notes: str) -> ExtractionPlan:\n    completion = await client.beta.chat.completions.parse(\n        model=\"gpt-4o-mini\",\n        temperature=0.0,\n        messages=[\n            {\"role\": \"system\", \"content\": \"Trích xuất danh sách đầu việc từ ghi chú trong thẻ <notes>. Không suy diễn người nhận nếu văn bản không nêu.\"},\n            {\"role\": \"user\", \"content\": f\"<notes>\\n{raw_notes}\\n</notes>\"},\n        ],\n        response_format=ExtractionPlan,\n    )\n    if completion.choices[0].finish_reason == \"length\":\n        raise RuntimeError(\"Kết quả bị cắt cụt do vượt max_completion_tokens\")\n    msg = completion.choices[0].message\n    if msg.refusal or msg.parsed is None:\n        raise ValueError(f\"Model từ chối xử lý: {msg.refusal}\")\n    return msg.parsed\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Không cho phép `None` hoặc cờ `is_sufficient_evidence: bool`**: Nếu bạn ép trường `answer: str` bắt buộc mà không có cờ báo thiếu dữ liệu, bạn đang gián tiếp ép LLM phải bịa câu trả lời khi kho tài liệu không có thông tin!",
    "glossary": [
      {
        "term": "Constrained Decoding",
        "meaningVi": "Cơ chế lọc xác suất token ngay tại động cơ sinh của LLM để loại bỏ 100% khả năng xuất ra cú pháp lệch JSON Schema."
      },
      {
        "term": "Refusal Handling",
        "meaningVi": "Xử lý nhánh phản hồi từ chối an toàn của model khi đầu vào vi phạm chính sách, tránh lỗi truy cập thuộc tính trên None."
      },
      {
        "term": "Abstention Field",
        "meaningVi": "Trường cờ nhị phân (vd is_sufficient_evidence) cho phép LLM báo cáo trung thực rằng ngữ cảnh hiện tại không đủ để kết luận."
      },
      {
        "term": "Verbatim Source Quote",
        "meaningVi": "Trường buộc LLM trích nguyên văn câu chữ từ văn bản nguồn để code Python hoặc con người đối chiếu nhanh chống bịa."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-16",
    "title": "OpenAI Platform — Function / Tool Calling Lifecycle & Parallel Calls",
    "url": "https://platform.openai.com/docs/guides/function-calling",
    "provider": "OpenAI Docs",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T03",
      "B3-T01",
      "B3-T02"
    ],
    "weekNumbers": [
      6,
      9
    ],
    "priority": "P0",
    "estimatedReadMinutes": 40,
    "guidedPointerVi": "Đọc thật kỹ sơ đồ 4 bước 'The function calling flow', 'Parallel function calling' và 'Best practices for defining functions' trước khi tự viết ToolDispatcher và Pure Python Loop.",
    "skipNoteVi": "Bỏ qua các Hosted Tools đóng sẵn của riêng một nhà cung cấp để nắm chắc giao thức JSON Schema dùng chung cho mọi model và MCP.",
    "coreTakeawaysVi": [
      "Sự thật cốt lõi nhất: LLM KHÔNG BAO GIỜ tự chạy hàm Python của bạn — LLM chỉ trả về đề xuất JSON tool_calls, còn code Backend của bạn mới giữ quyền kiểm duyệt và thực thi!",
      "Khi LLM trả về mảng tool_calls có N phần tử (Parallel Tool Calling), code của bạn bắt buộc phải trả về đủ N messages role='tool' khớp từng tool_call_id một.",
      "Không bao giờ phơi tham số nhạy cảm như workspace_id hay user_id ra JSON Schema cho LLM tự điền; phải tiêm cưỡng bức từ phiên xác thực của Server."
    ],
    "scrapedMarkdown": "### Official Reference: Function Calling 4-Step Protocol (`platform.openai.com/docs/guides/function-calling`)\n\n> \"The model never executes your function itself. It generates `tool_calls` containing function names and JSON arguments. Your application validates and executes them, returning a `tool` message matching each `tool_call_id`.\"\n\n#### 1. Vòng Điều Phối `ToolDispatcher` Xử Lý Cả Parallel Calls & Phản Hồi Lỗi Êm Ái\n```python\nimport json\nfrom pydantic import BaseModel, ValidationError\n\nasync def dispatch_tool_calls(\n    assistant_msg,\n    registry: dict[str, tuple[type[BaseModel], callable]],\n    authenticated_workspace_id: str,\n) -> list[dict]:\n    tool_messages: list[dict] = []\n    # Lặp qua ĐẦY ĐỦ 100% tool_calls trong lượt để không bao giờ thiếu tool_call_id!\n    for call in assistant_msg.tool_calls or []:\n        name = call.function.name\n        if name not in registry:\n            payload = {\"ok\": False, \"error\": f\"Unknown tool '{name}'. Use registered tools only.\"}\n        else:\n            schema_cls, handler = registry[name]\n            try:\n                raw_args = json.loads(call.function.arguments or \"{}\")\n                validated = schema_cls.model_validate(raw_args)\n                # Tiêm cưỡng bức workspace_id từ Server Auth — KHÔNG nhận từ LLM!\n                result = await handler(workspace_id=authenticated_workspace_id, args=validated)\n                payload = {\"ok\": True, \"data\": result}\n            except (json.JSONDecodeError, ValidationError, Exception) as exc:\n                payload = {\"ok\": False, \"error\": str(exc)}\n\n        tool_messages.append({\n            \"role\": \"tool\",\n            \"tool_call_id\": call.id,\n            \"content\": json.dumps(payload, ensure_ascii=False),\n        })\n    return tool_messages\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Chỉ lấy `assistant_msg.tool_calls[0]`**: Khi người dùng nhờ *\"Tạo giúp 2 task cho Minh và Lan\"*, model sinh 2 `tool_calls` cùng lúc; bỏ sót cái thứ 2 khiến lượt gọi LLM kế tiếp nổ `400 Bad Request` ngay lập tức!\n- **Để Exception trong Tool văng thẳng lên HTTP `500`**: Bắt lỗi rồi gói thành JSON gửi vào `role=\"tool\"` giúp Agent tự đọc hiểu lỗi và sửa lại tham số ở bước sau.",
    "glossary": [
      {
        "term": "tool_call_id",
        "meaningVi": "Mã định danh duy nhất nối cặp đề xuất gọi công cụ của assistant với kết quả thực thi role='tool' tương ứng."
      },
      {
        "term": "Parallel Tool Calling",
        "meaningVi": "Khả năng LLM phát ra nhiều yêu cầu gọi công cụ độc lập trong cùng một lượt phản hồi để Backend chạy đồng thời."
      },
      {
        "term": "Server-Side Context Injection",
        "meaningVi": "Nguyên tắc bảo mật tiêm thông tin định danh (workspace_id, user_id) từ tầng xác thực Server thay vì tin tham số LLM gửi."
      },
      {
        "term": "Error-as-Observation",
        "meaningVi": "Kỹ thuật biến ngoại lệ Validation/Domain thành thông điệp văn bản có hướng dẫn trả về cho LLM tự khắc phục."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-17",
    "title": "FastAPI StreamingResponse & Server-Sent Events (SSE) for Real-Time AI UX",
    "url": "https://fastapi.tiangolo.com/advanced/custom-response/",
    "provider": "FastAPI",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T04",
      "B3-T08"
    ],
    "weekNumbers": [
      6,
      13
    ],
    "priority": "P1",
    "estimatedReadMinutes": 25,
    "guidedPointerVi": "Đọc mục 'StreamingResponse' kết hợp async generator xuất khung chuẩn text/event-stream và cờ stream_options={'include_usage': True}.",
    "skipNoteVi": "Bỏ qua FileResponse truyền video dung lượng lớn và các lớp HTMLResponse render template cổ điển.",
    "coreTakeawaysVi": [
      "SSE (text/event-stream) hoạt động một chiều ngay trên HTTP chuẩn, nhẹ hơn và dễ đi qua Load Balancer/Cloud Proxy hơn nhiều so với WebSockets hai chiều.",
      "Luôn truyền stream_options={'include_usage': True} khi gọi OpenAI streaming để chunk cuối cùng vẫn trả về đủ số token giúp ghi bảng llm_usage_logs chính xác.",
      "Ở tầng Agent (Board 03–04), SSE không chỉ stream từng chữ mà còn stream từng mốc chuyển trạng thái Node (Planning -> Searching SOP -> Waiting Approval)."
    ],
    "scrapedMarkdown": "### Official Reference: FastAPI `StreamingResponse` & SSE (`fastapi.tiangolo.com`)\n\n> \"`StreamingResponse` takes an async generator or a normal generator/iterator and streams the response body incrementally, dramatically lowering Time-To-First-Token (TTFT) for LLM endpoints.\"\n\n#### 1. Phát Luồng `Server-Sent Events` Chuẩn Mực Vẫn Thu Đủ Chi Phí `Usage`\n```python\nimport json\nfrom collections.abc import AsyncGenerator\nfrom fastapi import APIRouter\nfrom fastapi.responses import StreamingResponse\nfrom openai import AsyncOpenAI\n\nrouter = APIRouter()\n\ndef sse_frame(event: str, data: dict) -> str:\n    return f\"event: {event}\\ndata: {json.dumps(data, ensure_ascii=False)}\\n\\n\"\n\nasync def stream_llm_events(client: AsyncOpenAI, messages: list[dict]) -> AsyncGenerator[str, None]:\n    stream = await client.chat.completions.create(\n        model=\"gpt-4o-mini\",\n        messages=messages,\n        stream=True,\n        stream_options={\"include_usage\": True},  # Lấy chính xác usage ở chunk cuối!\n    )\n    full_text: list[str] = []\n    usage_summary: dict = {}\n\n    async for chunk in stream:\n        if chunk.choices and chunk.choices[0].delta.content:\n            piece = chunk.choices[0].delta.content\n            full_text.append(piece)\n            yield sse_frame(\"token_delta\", {\"text\": piece})\n        if chunk.usage is not None:\n            usage_summary = {\"prompt_tokens\": chunk.usage.prompt_tokens, \"completion_tokens\": chunk.usage.completion_tokens}\n    yield sse_frame(\"done\", {\"full_length\": len(\"\".join(full_text)), \"usage\": usage_summary})\n\n@router.post(\"/api/v1/assistant/stream\")\nasync def chat_stream_endpoint(payload: dict) -> StreamingResponse:\n    return StreamingResponse(stream_llm_events(get_openai_client(), payload[\"messages\"]), media_type=\"text/event-stream\")\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Quên cặp xuống dòng kép `\\n\\n` ở cuối mỗi khung SSE**: Khiến trình duyệt hoặc `httpx.stream()` giữ dữ liệu trong buffer không chịu nhả sự kiện ra giao diện!",
    "glossary": [
      {
        "term": "SSE (Server-Sent Events)",
        "meaningVi": "Chuẩn truyền luồng sự kiện văn bản một chiều từ Server xuống Client trên một kết nối HTTP mở với định dạng event/data."
      },
      {
        "term": "TTFT (Time-To-First-Token)",
        "meaningVi": "Khoảng thời gian từ lúc người dùng bấm gửi tới lúc nhìn thấy ký tự hoặc trạng thái phản hồi đầu tiên trên màn hình."
      },
      {
        "term": "Async Generator",
        "meaningVi": "Hàm async def có chứa từ khóa yield giúp nhả từng gói dữ liệu ngay khi vừa nhận từ mạng mà không cần gom đầy RAM."
      },
      {
        "term": "include_usage",
        "meaningVi": "Tùy chọn buộc API đính kèm một chunk tổng kết số lượng input/output tokens ngay trước khi đóng luồng stream."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-18",
    "title": "pgvector Official Docs — Cosine Distance <=>, HNSW Index & Filtered SQL Search",
    "url": "https://github.com/pgvector/pgvector",
    "provider": "pgvector GitHub",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T05",
      "B2-T06",
      "B2-T08"
    ],
    "weekNumbers": [
      7,
      8
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc mục 'Querying' (toán tử Cosine <=>), 'Indexing -> HNSW' (vector_cosine_ops), 'Filtering' và tích hợp SQLAlchemy mapped_column(Vector(1536)).",
    "skipNoteVi": "Bỏ qua chỉ mục IVFFlat cũ (cần train tâm cụm lại khi dữ liệu tăng) và lượng tử hóa bit-vector dành cho quy mô trăm triệu dòng.",
    "coreTakeawaysVi": [
      "Gộp bảng nghiệp vụ (tasks) và bảng tri thức (document_chunks) vào cùng 1 Neon Postgres ACID giúp cập nhật/xóa phiên bản SOP mới không bao giờ để lại 'vector mồ côi'.",
      "Chú ý chiều sắp xếp: toán tử <=> trả về Cosine Distance (0.0 là giống hệt nhau) -> bắt buộc ORDER BY distance ASC; còn Similarity = 1 - Distance!",
      "Bắt buộc lọc WHERE workspace_id = :ws_id ngay bên trong câu lệnh SQL (Pre-filtering) để không rò rỉ tài liệu chéo và không bị mất kết quả khi lấy LIMIT K."
    ],
    "scrapedMarkdown": "### Official Reference: `pgvector` Similarity Search & HNSW (`github.com/pgvector/pgvector`)\n\n> \"Store your vectors with the rest of your data. Supports exact and approximate nearest neighbor search, L2 distance, inner product, and cosine distance (`<=>`), plus ACID compliance and point-in-time recovery.\"\n\n#### 1. Thiết Kế Bảng `document_chunks` Có Chỉ Mục `HNSW` & Truy Vấn Cô Lập `workspace_id`\n```python\nfrom uuid import UUID\nfrom pgvector.sqlalchemy import Vector\nfrom sqlalchemy import ForeignKey, Index, String, Text, select\nfrom sqlalchemy.ext.asyncio import AsyncSession\nfrom sqlalchemy.orm import Mapped, mapped_column\n\nclass DocumentChunkORM(Base):\n    __tablename__ = \"document_chunks\"\n    __table_args__ = (\n        Index(\"idx_chunks_ws_doc\", \"workspace_id\", \"document_id\"),\n        Index(\n            \"idx_chunks_embedding_hnsw\",\n            \"embedding\",\n            postgresql_using=\"hnsw\",\n            postgresql_ops={\"embedding\": \"vector_cosine_ops\"},\n        ),\n    )\n\n    id: Mapped[UUID] = mapped_column(primary_key=True)\n    workspace_id: Mapped[UUID] = mapped_column(nullable=False)  # Denormalize để lọc quyền siêu tốc!\n    document_id: Mapped[UUID] = mapped_column(ForeignKey(\"documents.id\", ondelete=\"CASCADE\"))\n    section_path: Mapped[str] = mapped_column(String(500))\n    content: Mapped[str] = mapped_column(Text, nullable=False)\n    embedding: Mapped[list[float]] = mapped_column(Vector(1536), nullable=False)\n\nasync def search_similar_chunks(session: AsyncSession, ws_id: UUID, query_vec: list[float], top_k: int = 5):\n    distance_expr = DocumentChunkORM.embedding.cosine_distance(query_vec)\n    stmt = (\n        select(DocumentChunkORM, (1.0 - distance_expr).label(\"similarity\"))\n        .where(DocumentChunkORM.workspace_id == ws_id)  # PRE-FILTER BẮT BUỘC!\n        .order_by(distance_expr.asc())                  # Khoảng cách NHỎ NHẤT đứng đầu!\n        .limit(top_k)\n    )\n    return (await session.execute(stmt)).all()\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Post-filtering sai lầm**: Lấy `LIMIT 5` toàn bảng rồi mới lọc `if row.workspace_id == ws_id` bằng Python — nếu 5 đoạn gần nhất đều của khách hàng khác, người dùng của bạn nhận về **0 kết quả**!",
    "glossary": [
      {
        "term": "Cosine Distance (<=>)",
        "meaningVi": "Độ đo góc lệch giữa 2 vector trong pgvector: càng gần 0.0 càng đồng nghĩa, tính bằng 1 trừ đi Cosine Similarity."
      },
      {
        "term": "HNSW Index",
        "meaningVi": "Đồ thị thế giới nhỏ phân cấp (Hierarchical Navigable Small World) giúp tìm xấp xỉ láng giềng gần nhất trong vài mili-giây."
      },
      {
        "term": "Pre-filtering",
        "meaningVi": "Áp dụng điều kiện lọc quyền hạn/metadata (WHERE workspace_id) ngay trong truy vấn DB trước/trong khi xếp hạng vector."
      },
      {
        "term": "Contextual Header Prefix",
        "meaningVi": "Kỹ thuật ghép đường dẫn tiêu đề mục cha vào đầu đoạn văn trước khi nhúng vector để đoạn nhỏ không mất chủ ngữ."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-19",
    "title": "PostgreSQL 16 Full-Text Search (tsvector) & Hybrid Reciprocal Rank Fusion (RRF)",
    "url": "https://www.postgresql.org/docs/16/textsearch-intro.html",
    "provider": "PostgreSQL",
    "boardId": "BOARD-02",
    "taskIds": [
      "B2-T07",
      "B2-T08"
    ],
    "weekNumbers": [
      8
    ],
    "priority": "P1",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc Mục 12.1 (Introduction) và 12.3 (to_tsvector('simple', ...), websearch_to_tsquery, ts_rank_cd) kết hợp công thức gộp hạng RRF trong 30 phút.",
    "skipNoteVi": "Bỏ qua cách viết bộ tách từ hình thái học tùy biến bằng C (Mục 12.6–12.11); cấu hình 'simple' có sẵn là chuẩn nhất cho tiếng Việt & mã kỹ thuật.",
    "coreTakeawaysVi": [
      "Dense Vector Search tìm ngữ nghĩa rất giỏi nhưng dễ trượt mã lỗi chính xác (ERR_ACC_409), mã sự kiện hoặc thuật ngữ khóa cố định trong bảng Glossary.",
      "Dùng to_tsvector('simple', content) trên cùng bảng PostgreSQL giúp bắt trúng 100% từ khóa chính xác tiếng Việt mà không tốn thêm 1MB RAM dịch vụ ngoài.",
      "Reciprocal Rank Fusion (RRF) gộp kết quả dựa trên thứ hạng 1/(60 + rank) thay vì điểm thô vì thang điểm Cosine và ts_rank không cùng đơn vị đo."
    ],
    "scrapedMarkdown": "### Official Reference: PostgreSQL 16 Full-Text Search & Hybrid RRF (`postgresql.org/docs/16`)\n\n> \"Full Text Searching provides the capability to identify natural-language documents that satisfy a query, and optionally to sort them by relevance using `to_tsvector` and `websearch_to_tsquery`.\"\n\n#### 1. Hợp Nhất Kết Quả `pgvector` + `tsvector` Bằng `Reciprocal Rank Fusion` (15 Dòng Python)\n```python\nfrom collections import defaultdict\nfrom uuid import UUID\n\ndef reciprocal_rank_fusion(\n    vector_ranked_ids: list[UUID],\n    keyword_ranked_ids: list[UUID],\n    k_constant: int = 60,\n    top_k: int = 5,\n) -> list[tuple[UUID, float]]:\n    rrf_scores: dict[UUID, float] = defaultdict(float)\n\n    for rank, chunk_id in enumerate(vector_ranked_ids, start=1):\n        rrf_scores[chunk_id] += 1.0 / (k_constant + rank)\n\n    for rank, chunk_id in enumerate(keyword_ranked_ids, start=1):\n        rrf_scores[chunk_id] += 1.0 / (k_constant + rank)\n\n    sorted_pairs = sorted(rrf_scores.items(), key=lambda item: item[1], reverse=True)\n    return sorted_pairs[:top_k]\n\ndef verify_grounded_citations(cited_aliases: list[str], allowed_aliases: set[str]) -> list[str]:\n    # Hậu kiểm tất định: loại bỏ 100% mã trích dẫn ảo giác (vd 'SRC-99') không nằm trong ngữ cảnh!\n    return [alias for alias in cited_aliases if alias in allowed_aliases]\n```\n\n#### 2. Truy Vấn Nhánh Từ Khóa Chuẩn Cho Tiếng Việt & Mã Kỹ Thuật\n```sql\nSELECT id, ts_rank_cd(to_tsvector('simple', content), websearch_to_tsquery('simple', :query)) AS kw_score\nFROM document_chunks\nWHERE workspace_id = :ws_id\n  AND to_tsvector('simple', content) @@ websearch_to_tsquery('simple', :query)\nORDER BY kw_score DESC\nLIMIT 15;\n```\n\n#### 3. Cạm bẫy Thực chiến\n- **Dùng cấu hình `'english'` cho văn bản tiếng Việt**: Bộ stemmer tiếng Anh sẽ cắt cụt đuôi từ tiếng Việt gây sai lệch kết quả; luôn truyền `'simple'` tường minh!",
    "glossary": [
      {
        "term": "to_tsvector('simple', ...)",
        "meaningVi": "Hàm tách văn bản thành tập từ khóa chuẩn hóa chữ thường theo khoảng trắng, không cắt gốc từ sai với tiếng Việt."
      },
      {
        "term": "RRF (Reciprocal Rank Fusion)",
        "meaningVi": "Thuật toán hợp nhất đa nguồn tìm kiếm theo công thức 1/(60 + hạng), cực kỳ bền vững không cần hiệu chỉnh trọng số phức tạp."
      },
      {
        "term": "Hit Rate@5 & MRR",
        "meaningVi": "Hai chỉ số vàng đo tầng Retrieval: tỷ lệ đáp án nằm trong Top-5 và trung bình nghịch đảo thứ hạng của đoạn đúng đầu tiên."
      },
      {
        "term": "Post-generation Citation Check",
        "meaningVi": "Bước code Python kiểm tra mọi mã trích dẫn LLM trả về có thật sự nằm trong tập tài liệu vừa nạp vào prompt hay không."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-20",
    "title": "Anthropic Engineering — Building Effective Agents (Workflows vs. Agents & ACI)",
    "url": "https://www.anthropic.com/engineering/building-effective-agents",
    "provider": "Anthropic Engineering",
    "boardId": "BOARD-03",
    "taskIds": [
      "B3-T01",
      "B3-T02",
      "B3-T03",
      "B4-T05",
      "B5-T08"
    ],
    "weekNumbers": [
      9,
      10,
      15,
      24
    ],
    "priority": "P0",
    "estimatedReadMinutes": 45,
    "guidedPointerVi": "Tài liệu gối đầu giường bắt buộc đọc 2 lần: Phiên 1 đọc 'When (and when not) to use agents' + 5 mẫu Workflows; Phiên 2 đọc 'Agents' & 'Appendix 2: Prompt engineering your tools'.",
    "skipNoteVi": "Lần đọc đầu ở Tuần 09 có thể lướt nhanh Appendix 1 về Coding Agents chuyên sâu để tập trung trọn vẹn vào ranh giới Workflow vs Agent.",
    "coreTakeawaysVi": [
      "Luôn chọn giải pháp đơn giản nhất đạt hiệu quả: nếu luồng bước đã cố định và biết trước 100%, Deterministic Workflow nhanh hơn, rẻ hơn và ổn định hơn Autonomous Agent gấp nhiều lần.",
      "Chỉ nâng cấp lên Autonomous Agent khi số bước thực thi, chiến lược tra cứu và công cụ cần gọi phụ thuộc động vào kết quả quan sát trung gian.",
      "Đầu tư công sức vào ACI (Agent-Computer Interface — docstring, kiểu enum, ví dụ tham số, thông báo lỗi rõ ràng của Tool) mang lại hiệu quả cao hơn sửa System Prompt mơ hồ."
    ],
    "scrapedMarkdown": "### Official Reference: Building Effective Agents (`anthropic.com/engineering`)\n\n> \"Consistently, the most successful implementations weren't using complex frameworks or specialized libraries. Instead, they were building with simple, composable patterns: start with deterministic workflows, and only add autonomous agency where open-ended dynamic steps are genuinely required.\"\n\n#### 1. Ma Trận Chọn Kiến Trúc & Vòng Lặp `Pure Python Agent` Có 3 Tầng Chốt Chặn\n```python\nimport hashlib\nimport json\n\n# 5 Mẫu Workflows tất định trước khi nghĩ tới Autonomous Agent:\n# 1. Prompt Chaining -> 2. Routing -> 3. Parallelization -> 4. Orchestrator-Workers -> 5. Evaluator-Optimizer\n\nasync def run_pure_python_agent(state, llm_client, tool_registry) -> str:\n    while state.current_step < state.max_steps:\n        if state.accumulated_cost_usd >= state.max_cost_usd:\n            state.status = \"STOPPED_BUDGET\"\n            break\n\n        state.current_step += 1\n        assistant_msg, step_cost = await llm_client.step(state.messages, tools=tool_registry.schemas())\n        state.accumulated_cost_usd += step_cost\n        state.messages.append(assistant_msg)\n\n        # Điều kiện dừng tự nhiên: LLM không yêu cầu gọi thêm Tool nào nữa\n        if not assistant_msg.get(\"tool_calls\"):\n            state.status = \"COMPLETED\"\n            return assistant_msg.get(\"content\", \"\")\n\n        for call in assistant_msg[\"tool_calls\"]:\n            sig = hashlib.sha256(f\"{call['name']}:{json.dumps(call['args'], sort_keys=True)}\".encode()).hexdigest()\n            state.seen_signatures[sig] = state.seen_signatures.get(sig, 0) + 1\n            if state.seen_signatures[sig] > 2:\n                obs = \"[LOOP_GUARD] Công cụ này vừa được gọi lặp với cùng tham số. Hãy tổng hợp dữ liệu hiện có.\"\n            else:\n                obs = await tool_registry.execute_safely(call[\"name\"], call[\"args\"])\n            state.messages.append({\"role\": \"tool\", \"tool_call_id\": call[\"id\"], \"content\": obs})\n\n    return await llm_client.force_final_summary(state.messages)\n```\n\n#### 2. Cạm bẫy Thực chiến (\"Cây Búa Agent\")\n- Nhét bài toán trích xuất biên bản 3 bước cố định vào vòng lặp Agent tự chủ làm độ trễ vọt từ `1.8s` lên `18s` và đội chi phí gấp 5 lần!",
    "glossary": [
      {
        "term": "Deterministic Workflow",
        "meaningVi": "Hệ thống nơi LLM và Tools được điều phối theo luồng code cố định do kỹ sư lập trình sẵn (Chaining, Routing, Parallel)."
      },
      {
        "term": "Autonomous Agent",
        "meaningVi": "Hệ thống nơi LLM tự chủ điều hướng quy trình và chọn công cụ trong vòng lặp dựa trên phản hồi từ môi trường."
      },
      {
        "term": "ACI (Agent-Computer Interface)",
        "meaningVi": "Nghệ thuật thiết kế tên hàm, schema tham số và thông báo lỗi của Tool tối ưu riêng cho khả năng đọc hiểu của LLM."
      },
      {
        "term": "Evaluator-Optimizer",
        "meaningVi": "Mẫu kiến trúc tách một bước sinh bản nháp và một bước chấm kiểm định theo rubric cụ thể có giới hạn số vòng sửa."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-21",
    "title": "LangGraph v1 Official Docs — Graph API (StateGraph, Reducers, Nodes & Command)",
    "url": "https://docs.langchain.com/oss/python/langgraph/graph-api",
    "provider": "LangGraph Docs",
    "boardId": "BOARD-03",
    "taskIds": [
      "B3-T04"
    ],
    "weekNumbers": [
      11
    ],
    "priority": "P0",
    "estimatedReadMinutes": 45,
    "guidedPointerVi": "Đọc kỹ các mục 'State (Schema & Reducers)', 'Nodes', 'Normal & Conditional Edges' và đối tượng 'Command(update=..., goto=...)' trong 45 phút.",
    "skipNoteVi": "Tạm bỏ qua 'Send API' và 'Subgraphs' ở Tuần 11 (sẽ học chuyên sâu ở Tuần 14–15 của Board 04); bỏ qua các tính năng LangGraph Platform trả phí.",
    "coreTakeawaysVi": [
      "Mỗi Node trong LangGraph chỉ là một hàm Python thuần nhận state hiện tại và trả về dictionary chứa phần thay đổi (partial delta) — tuyệt đối không mutate state tại chỗ!",
      "Trường không gắn Annotated sẽ bị ghi đè (override) sau mỗi bước; trường gắn Annotated[list, reducer] (như add_messages hoặc custom merge_cost) sẽ được gộp an toàn.",
      "Mọi dữ liệu đặt trong State bắt buộc phải tuần tự hóa được ra JSON/msgpack (cấm nhét trực tiếp DB connection hay HTTP client socket vào State!)."
    ],
    "scrapedMarkdown": "### Official Reference: LangGraph v1 `StateGraph` & Reducers (`docs.langchain.com`)\n\n> \"Graphs in LangGraph model agent workflows as explicit state machines built from three key components: `State` (a shared data structure with optional reducer functions), `Nodes` (Python functions encoding logic), and `Edges` (routing rules).\"\n\n#### 1. Đồ Thị `StateGraph` Tường Minh Với Custom Cost Reducer & Conditional Routing\n```python\nfrom typing import Annotated, Literal, TypedDict\nfrom langchain_core.messages import AnyMessage\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.graph.message import add_messages\n\ndef accumulate_usd(current: float, delta: float) -> float:\n    return round(current + delta, 6)\n\nclass WorkAgentState(TypedDict):\n    messages: Annotated[list[AnyMessage], add_messages]\n    accumulated_cost_usd: Annotated[float, accumulate_usd]\n    workspace_id: str\n    step_count: int\n    max_steps: int\n    route_mode: Literal[\"fast_workflow\", \"agent_loop\"]\n\nasync def executor_node(state: WorkAgentState) -> dict:\n    # KHÔNG viết state[\"step_count\"] += 1! Trả về delta dict bất biến:\n    ai_msg, call_cost = await invoke_model_with_tools(state)\n    return {\n        \"messages\": [ai_msg],\n        \"step_count\": state[\"step_count\"] + 1,\n        \"accumulated_cost_usd\": call_cost,  # Tự cộng dồn an toàn qua accumulate_usd!\n    }\n\ndef route_after_executor(state: WorkAgentState) -> Literal[\"tool_node\", \"synthesizer_node\"]:\n    has_calls = bool(getattr(state[\"messages\"][-1], \"tool_calls\", None))\n    return \"tool_node\" if (has_calls and state[\"step_count\"] < state[\"max_steps\"]) else \"synthesizer_node\"\n\nbuilder = StateGraph(WorkAgentState)\nbuilder.add_node(\"executor_node\", executor_node)\nbuilder.add_node(\"tool_node\", tool_execution_node)\nbuilder.add_node(\"synthesizer_node\", synthesizer_node)\nbuilder.add_edge(START, \"executor_node\")\nbuilder.add_conditional_edges(\"executor_node\", route_after_executor)\nbuilder.add_edge(\"tool_node\", \"executor_node\")\nbuilder.add_edge(\"synthesizer_node\", END)\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Quên `Annotated[..., add_messages]` trên cột `messages`**: Node sau trả về `[new_msg]` sẽ xóa trắng toàn bộ lịch sử hội thoại và câu hỏi gốc của người dùng!",
    "glossary": [
      {
        "term": "StateGraph",
        "meaningVi": "Lớp đồ thị trạng thái tường minh của LangGraph mô hình hóa Agent thành các đỉnh xử lý (Nodes) và cung chuyển tiếp (Edges)."
      },
      {
        "term": "State Reducer",
        "meaningVi": "Hàm quy định cách gộp bản cập nhật mới từ Node vào trạng thái hiện tại (ghi đè, nối mảng hay cộng dồn chi phí)."
      },
      {
        "term": "Super-step",
        "meaningVi": "Một nhịp đồng hồ thực thi của đồ thị (tương tự 1 vòng lặp frame), cuối mỗi super-step trạng thái được chụp Checkpoint."
      },
      {
        "term": "Command(update, goto)",
        "meaningVi": "Đối tượng trả về từ Node cho phép vừa cập nhật State vừa chỉ định động Node kế tiếp trong cùng một bước."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-22",
    "title": "LangGraph Persistence & AsyncPostgresSaver on Neon Serverless",
    "url": "https://docs.langchain.com/oss/python/langgraph/persistence",
    "provider": "LangGraph Docs",
    "boardId": "BOARD-03",
    "taskIds": [
      "B3-T05",
      "B4-T07"
    ],
    "weekNumbers": [
      11,
      12,
      18
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc 'Threads', 'Checkpoints', 'Get state / Get state history' và cấu hình AsyncConnectionPool cho langgraph-checkpoint-postgres trong 35 phút.",
    "skipNoteVi": "Bỏ qua Custom Cipher Encryption cấp thấp ở lần tích hợp đầu tiên.",
    "coreTakeawaysVi": [
      "AsyncPostgresSaver tự động lưu snapshot trạng thái đồ thị xuống Neon Postgres sau mỗi super-step theo thread_id, giữ RAM máy <= 8GB luôn dưới 220MB.",
      "Khi kết nối qua endpoint PgBouncer (-pooler) của Neon Serverless bằng psycopg v3, bắt buộc truyền autocommit=True và prepare_threshold=0 để không lỗi prepared statements!",
      "Hàm graph.aget_state_history(config) cho phép du hành thời gian (Time-Travel Debugging) xem lại chính xác trạng thái Agent ở bất kỳ bước nào trong quá khứ."
    ],
    "scrapedMarkdown": "### Official Reference: LangGraph Persistence & `AsyncPostgresSaver` (`docs.langchain.com`)\n\n> \"LangGraph has a built-in persistence layer, implemented through checkpointers. When you compile a graph with a checkpointer, the checkpointer saves a `checkpoint` of the graph state at every super-step to a `thread`.\"\n\n#### 1. Khởi Tạo `AsyncPostgresSaver` Chuẩn Sản Xuất Cho Neon Serverless (`< 25MB Pool RAM`)\n```python\nfrom contextlib import asynccontextmanager\nfrom psycopg_pool import AsyncConnectionPool\nfrom langgraph.checkpoint.postgres.aio import AsyncPostgresSaver\n\n@asynccontextmanager\nasync def create_neon_checkpointer(neon_conninfo: str):\n    # BẮT BUỘC cho Neon Pooler + AsyncPostgresSaver: autocommit=True & prepare_threshold=0\n    connection_kwargs = {\n        \"autocommit\": True,\n        \"prepare_threshold\": 0,\n    }\n    async with AsyncConnectionPool(\n        conninfo=neon_conninfo,\n        min_size=1,\n        max_size=4,  # Tiết kiệm tuyệt đối RAM và connection quota!\n        kwargs=connection_kwargs,\n    ) as pool:\n        checkpointer = AsyncPostgresSaver(pool)\n        await checkpointer.setup()  # Tự tạo bảng checkpoints, checkpoint_blobs, checkpoint_writes\n        yield checkpointer\n\n# Sử dụng thread_id gắn chặt với workspace_id để chống đọc trộm phiên làm việc chéo:\ndef build_thread_config(workspace_id: str, thread_id: str) -> dict:\n    return {\"configurable\": {\"thread_id\": f\"{workspace_id}:{thread_id}\"}}\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Dùng `InMemorySaver` cho server chạy thật**: Mất sạch toàn bộ phiên chờ phê duyệt ngay khi Uvicorn reload và tích tụ rò rỉ RAM theo thời gian!\n- **Cho phép Client truyền `thread_id` bất kỳ không gắn `workspace_id`**: Kẻ tấn công đoán được `thread_id` sẽ khôi phục và đọc lén toàn bộ lịch sử của dự án khác.",
    "glossary": [
      {
        "term": "Thread (thread_id)",
        "meaningVi": "Luồng định danh duy nhất cho một phiên làm việc bền vững, gom chuỗi các checkpoints nối tiếp nhau qua nhiều lượt gọi."
      },
      {
        "term": "Checkpoint Snapshot",
        "meaningVi": "Bản chụp đầy đủ giá trị State và danh sách Node kế tiếp tại ranh giới kết thúc mỗi super-step trong PostgreSQL."
      },
      {
        "term": "prepare_threshold=0",
        "meaningVi": "Cấu hình psycopg v3 tắt server-side prepared statements để tương thích hoàn toàn với PgBouncer Transaction Pooling."
      },
      {
        "term": "Time-Travel Replay",
        "meaningVi": "Khả năng truyền lại một checkpoint_id cũ để tái hiện hoặc rẽ nhánh thực thi mới từ một thời điểm quá khứ."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-23",
    "title": "LangGraph Memory Architecture — Short-Term Context Budgeting & Long-Term Store",
    "url": "https://docs.langchain.com/oss/python/langgraph/memory",
    "provider": "LangGraph Docs",
    "boardId": "BOARD-03",
    "taskIds": [
      "B3-T05",
      "B3-T06"
    ],
    "weekNumbers": [
      11,
      12
    ],
    "priority": "P1",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'Short-term memory (Trim / Summarize messages)' và 'Long-term memory (Store & Namespaces)' để tách bạch rõ 3 nguồn tri thức trong hệ thống.",
    "skipNoteVi": "Bỏ qua các dịch vụ Memory Cloud trả phí của bên thứ ba — Neon PostgreSQL lưu trữ gọn cả Checkpoints, Workspace Memories lẫn pgvector RAG.",
    "coreTakeawaysVi": [
      "Tách rõ 3 tầng dữ liệu: (1) SOP RAG (văn bản quy định chính thức), (2) Thread Checkpointer (nhiệm vụ đang làm dở), (3) Long-term Workspace Memory (quy ước định dạng xuyên qua mọi thread_id).",
      "Không xóa dữ liệu khỏi Graph State lưu DB để giữ nguyên lịch sử Audit; chỉ nén các ToolMessage cũ (> 2 lượt trước) trong bản view tạm thời ngay trước khi gọi llm.ainvoke().",
      "Chống 'Memory Poisoning': khi cập nhật quy ước mới cùng chủ đề, phải ghi đè theo khóa (key/topic upsert) thay vì lưu song song 2 quy tắc mâu thuẫn nhau."
    ],
    "scrapedMarkdown": "### Official Reference: Short-Term vs. Long-Term Agent Memory (`docs.langchain.com`)\n\n> \"Short-term memory lets your application remember previous interactions within a single `thread_id`. Long-term memory lets systems retain user or workspace-specific conventions across different conversation threads using namespaced key-value stores.\"\n\n#### 1. Bộ Nén Ngữ Cảnh Không Phá Vỡ Cặp `AIMessage[tool_calls] ↔ ToolMessage`\n```python\nfrom langchain_core.messages import AIMessage, AnyMessage, ToolMessage\n\ndef build_compact_llm_view(\n    messages: list[AnyMessage],\n    keep_recent_messages: int = 6,\n    max_old_tool_chars: int = 260,\n) -> list[AnyMessage]:\n    cutoff = max(0, len(messages) - keep_recent_messages)\n    projected: list[AnyMessage] = []\n\n    for idx, msg in enumerate(messages):\n        # Giữ nguyên cấu trúc role & tool_call_id của tin nhắn cũ nhưng thu gọn nội dung JSON khổng lồ!\n        if idx < cutoff and isinstance(msg, ToolMessage) and isinstance(msg.content, str):\n            if len(msg.content) > max_old_tool_chars:\n                compact_text = msg.content[:max_old_tool_chars] + \"... [Compacted older observation]\"\n                projected.append(ToolMessage(content=compact_text, tool_call_id=msg.tool_call_id, name=msg.name))\n                continue\n        projected.append(msg)\n    return projected\n```\n\n#### 2. Quy Tắc Upsert Cho `WorkspaceMemory` Chống Xung Đột Quy Ước\n```sql\n-- Cập nhật quy ước theo (workspace_id, rule_key) thay vì INSERT mù sinh mâu thuẫn:\nINSERT INTO workspace_memories (workspace_id, rule_key, rule_text, updated_at)\nVALUES (:ws_id, :rule_key, :rule_text, NOW())\nON CONFLICT (workspace_id, rule_key)\nDO UPDATE SET rule_text = EXCLUDED.rule_text, updated_at = NOW();\n```\n\n#### 3. Cạm bẫy Thực chiến\n- **Cho Agent tự động ghi mọi suy đoán nháp vào Long-term Memory**: Một ảo giác ở phiên thứ Hai sẽ đầu độc toàn bộ các phiên làm việc cả tuần sau (*Memory Poisoning*)!",
    "glossary": [
      {
        "term": "Short-Term Thread Memory",
        "meaningVi": "Bộ nhớ phiên gắn liền với một thread_id cụ thể, lưu lịch sử từng bước của nhiệm vụ hiện hành."
      },
      {
        "term": "Long-Term Cross-Thread Store",
        "meaningVi": "Kho lưu trữ quy ước, sở thích và bài học chuẩn hóa theo namespace workspace_id dùng lại ở mọi phiên mới."
      },
      {
        "term": "Observation Masking",
        "meaningVi": "Kỹ thuật thu gọn kết quả JSON thô của các lượt gọi Tool cũ thành dòng tóm tắt ngắn để giảm 40–65% input tokens."
      },
      {
        "term": "Memory Poisoning",
        "meaningVi": "Hiện tượng thông tin sai lệch hoặc độc hại được lưu vào bộ nhớ dài hạn làm hỏng hành vi của Agent ở các phiên kế tiếp."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-24",
    "title": "LangGraph Human-in-the-Loop — interrupt() & Command(resume=...) Patterns",
    "url": "https://docs.langchain.com/oss/python/langgraph/interrupts",
    "provider": "LangGraph Docs",
    "boardId": "BOARD-03",
    "taskIds": [
      "B3-T07",
      "B4-T07"
    ],
    "weekNumbers": [
      13,
      18
    ],
    "priority": "P0",
    "estimatedReadMinutes": 40,
    "guidedPointerVi": "Đọc cực kỹ 'Pause using interrupt', 'Resume using Command', mẫu 'Approve or Reject / Edit Tool Calls' và mục cảnh báo 'Rules of interrupts' trong 40 phút.",
    "skipNoteVi": "Bỏ qua cú pháp breakpoint tĩnh cũ (interrupt_before tĩnh không mang payload động linh hoạt bằng hàm interrupt() mới).",
    "coreTakeawaysVi": [
      "Khi chạm interrupt(payload), tiến trình lưu Checkpoint xuống Neon Postgres rồi kết thúc HTTP request ngay lập tức — chờ người duyệt 5 phút hay 3 ngày tốn đúng 0MB RAM!",
      "QUY TẮC SỐNG CÒN 1: Khi gọi Command(resume=decision), Node chứa interrupt() sẽ CHẠY LẠI TỪ DÒNG ĐẦU TIÊN — mọi code có side-effect đặt trước interrupt() phải tách sang Node riêng hoặc lũy đẳng!",
      "QUY TẮC SỐNG CÒN 2: Tuyệt đối KHÔNG bọc lệnh interrupt() bên trong khối try...except Exception: rộng vì nó sẽ bắt nuốt mất ngoại lệ điều khiển nội bộ GraphInterrupt!"
    ],
    "scrapedMarkdown": "### Official Reference: LangGraph `interrupt()` & Durable HITL (`docs.langchain.com`)\n\n> \"`interrupt()` pauses graph execution by raising a special control-flow exception, persisting state via the checkpointer so no worker or memory is held while waiting for human input. When resumed with `Command(resume=value)`, the node re-executes from the beginning.\"\n\n#### 1. Mẫu `approval_gate_node` Chuẩn Công Nghiệp Hỗ Trợ `APPROVE / EDIT / REJECT`\n```python\nfrom typing import Literal\nfrom langchain_core.messages import ToolMessage\nfrom langgraph.types import Command, interrupt\n\nasync def approval_gate_node(state: WorkAgentState) -> Command[Literal[\"tool_node\", \"executor_node\"]]:\n    last_ai = state[\"messages\"][-1]\n    pending_calls = getattr(last_ai, \"tool_calls\", [])\n\n    # KHÔNG bọc dòng interrupt() này trong try...except Exception!\n    # KHÔNG đặt lệnh ghi DB không lũy đẳng ở phía trên dòng này!\n    human_decision: dict = interrupt({\n        \"summary\": \"Phê duyệt thao tác thay đổi dữ liệu nhạy cảm\",\n        \"proposed_calls\": pending_calls,\n        \"allowed_actions\": [\"APPROVE\", \"EDIT\", \"REJECT\"],\n    })\n\n    action = human_decision.get(\"action\")\n    if action == \"APPROVE\":\n        return Command(goto=\"tool_node\")\n\n    if action == \"EDIT\":\n        return Command(update={\"approved_arg_overrides\": human_decision.get(\"modified_args\", {})}, goto=\"tool_node\")\n\n    # Nhánh REJECT: Phải trả đủ ToolMessage khớp tool_call_id để không gãy giao thức OpenAI!\n    reason = human_decision.get(\"comment\", \"Người kiểm duyệt từ chối thực thi.\")\n    rejection_msgs = [\n        ToolMessage(content=f\"[HUMAN_REJECTED] {reason}\", tool_call_id=c[\"id\"], name=c[\"name\"])\n        for c in pending_calls\n    ]\n    return Command(update={\"messages\": rejection_msgs}, goto=\"executor_node\")\n```\n\n#### 2. Chống Lỗi Bấm Đúp Phê Duyệt (`Double-Submit Race Condition`)\n- Dùng câu lệnh cập nhật nguyên tử `UPDATE agent_runs SET status='RUNNING' WHERE thread_id=:tid AND status='WAITING_APPROVAL'` tại tầng API `/resume`: request thứ hai tới trễ 50ms thấy 0 dòng đổi sẽ trả ngay **`409 Conflict`**!",
    "glossary": [
      {
        "term": "interrupt(payload)",
        "meaningVi": "Nguyên hàm đóng băng đồ thị LangGraph tại chỗ, đẩy thông tin xem trước ra ngoài và giải phóng 100% tài nguyên tiến trình."
      },
      {
        "term": "Command(resume=...)",
        "meaningVi": "Lệnh đánh thức một thread đang đóng băng từ Postgres Checkpointer và truyền quyết định của con người vào điểm dừng."
      },
      {
        "term": "Node Re-execution Rule",
        "meaningVi": "Cơ chế LangGraph chạy lại từ đầu hàm Node chứa interrupt() khi resume, đòi hỏi tách bạch phần side-effect ra sau cổng duyệt."
      },
      {
        "term": "Action Diff Preview",
        "meaningVi": "Bản tóm tắt rõ những bản ghi nào sắp bị sửa/xóa để con người có đủ thông tin ra quyết định Approve, Edit hay Reject."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-25",
    "title": "FastAPI Lifespan Events (asynccontextmanager) for Shared Connection Pools",
    "url": "https://fastapi.tiangolo.com/advanced/events/",
    "provider": "FastAPI",
    "boardId": "BOARD-03",
    "taskIds": [
      "B3-T08",
      "B4-T07"
    ],
    "weekNumbers": [
      13,
      18
    ],
    "priority": "P1",
    "estimatedReadMinutes": 15,
    "guidedPointerVi": "Đọc đúng ví dụ '@asynccontextmanager async def lifespan(app: FastAPI):' trong 15 phút để quản lý tập trung DB Pool, Checkpointer, MCP Gateway và Langfuse flush.",
    "skipNoteVi": "Bỏ qua sự kiện @app.on_event('startup') và @app.on_event('shutdown') cũ đã bị FastAPI đánh dấu deprecated.",
    "coreTakeawaysVi": [
      "Lifespan đảm bảo toàn bộ ứng dụng chỉ mở đúng 1 AsyncConnectionPool nhỏ gọn lúc khởi động và đóng sạch sẽ mọi kết nối + flush Langfuse buffer trước khi tắt.",
      "Lưu các tài nguyên hạ tầng dùng chung (checkpointer, compiled_graph, mcp_gateway) vào app.state để các route truy xuất an toàn mà không dùng biến toàn cục rải rác.",
      "Thiết kế này giữ cho bài kiểm thử pytest dễ dàng bật/tắt vòng đời ứng dụng nhiều lần mà không bao giờ bị treo tiến trình do rò rỉ pool ngầm."
    ],
    "scrapedMarkdown": "### Official Reference: FastAPI `lifespan` Resource Management (`fastapi.tiangolo.com`)\n\n> \"You can define logic (code) that should be executed before the application starts up, and right when the application is shutting down, using an `@asynccontextmanager` `lifespan` function.\"\n\n#### 1. Quản Lý Tập Trung `Neon Pool`, `AsyncPostgresSaver` & `Langfuse Flush`\n```python\nfrom contextlib import asynccontextmanager\nfrom fastapi import FastAPI\nfrom psycopg_pool import AsyncConnectionPool\nfrom langgraph.checkpoint.postgres.aio import AsyncPostgresSaver\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # --- STARTUP: Mở đúng 1 pool gọn nhẹ (<25MB RAM) cho toàn bộ tiến trình ---\n    async with AsyncConnectionPool(\n        conninfo=settings.database_url.get_secret_value(),\n        min_size=1,\n        max_size=4,\n        kwargs={\"autocommit\": True, \"prepare_threshold\": 0},\n    ) as pool:\n        checkpointer = AsyncPostgresSaver(pool)\n        await checkpointer.setup()\n        app.state.checkpointer = checkpointer\n        app.state.workforce_graph = build_workforce_graph(checkpointer=checkpointer)\n        yield\n        # --- SHUTDOWN: Đẩy nốt các spans quan sát cuối cùng trước khi thoát ---\n        if getattr(app.state, \"langfuse_client\", None) is not None:\n            app.state.langfuse_client.flush()\n\napp = FastAPI(title=\"Personal Workforce Learning OS Backend\", version=\"1.0.0\", lifespan=lifespan)\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Mở `AsyncConnectionPool` mới bên trong từng HTTP request**: Chỉ sau 15 requests đồng thời, bạn sẽ làm nổ trần kết nối của Cloud PostgreSQL và làm độ trễ mỗi request tăng thêm 400ms bắt tay TLS!\n- **Quên `langfuse.flush()` ở nửa sau `yield`**: Khi container redeploy, các trace gửi bất đồng bộ còn nằm trong hàng đợi bộ nhớ sẽ bị mất trắng.",
    "glossary": [
      {
        "term": "lifespan Context Manager",
        "meaningVi": "Hàm quản lý vòng đời cấp ứng dụng của FastAPI: phần trước yield chạy khi bật server, phần sau yield chạy khi tắt server."
      },
      {
        "term": "app.state",
        "meaningVi": "Vùng chứa đối tượng hạ tầng khởi tạo một lần (Graph, Pool, Gateway) gắn trực tiếp vào instance FastAPI."
      },
      {
        "term": "Graceful Shutdown",
        "meaningVi": "Quy trình tắt dịch vụ êm ái: ngừng nhận request mới, hoàn tất thao tác đang dở, đẩy hết log nền và đóng sạch socket DB."
      },
      {
        "term": "Connection Leak",
        "meaningVi": "Lỗi mở kết nối DB/HTTP nhưng không đóng khi xảy ra ngoại lệ, làm cạn kiệt tài nguyên sau vài giờ vận hành."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-26",
    "title": "LangGraph Multi-Agent Systems — Supervisor, Subgraph Isolation & Send Map-Reduce",
    "url": "https://docs.langchain.com/oss/python/langgraph/use-subgraphs",
    "provider": "LangGraph Docs",
    "boardId": "BOARD-04",
    "taskIds": [
      "B4-T01",
      "B4-T05",
      "B4-T06"
    ],
    "weekNumbers": [
      14,
      15
    ],
    "priority": "P0",
    "estimatedReadMinutes": 45,
    "guidedPointerVi": "Đọc 'Subgraphs with different state schemas' (cô lập ngữ cảnh nháp của Sub-agent), mô hình 'Supervisor' và 'Send API' cho Parallel Fan-out/Fan-in.",
    "skipNoteVi": "Bỏ qua mô hình mạng lưới tự do Peer-to-Peer Swarm nhiều tầng không có Supervisor kiểm soát (rất dễ lặp bóng bàn vô tận trên Production).",
    "coreTakeawaysVi": [
      "Mô hình Blackboard State giúp giảm 55–75% chi phí token: Sub-agent làm nháp trong State riêng của Subgraph rồi chỉ nộp HandoffPacket tinh gọn kèm trích dẫn về Blackboard.",
      "Luôn thiết kế nhánh Fast-Path trên Supervisor: câu hỏi đơn giản 1 bước chỉ gọi 1 Agent, không máy móc bật đủ cả 5 Agents (Planner/Research/Analyst/Executor/Reviewer).",
      "Khi dùng Send() chạy song song tối đa 3 Research Workers, bọc từng worker bằng bộ bắt lỗi bán phần (FailedBranchRecord) để 1 nhánh lỗi không hủy 2 nhánh lành."
    ],
    "scrapedMarkdown": "### Official Reference: LangGraph Subgraph Isolation & `Send` Fan-Out (`docs.langchain.com`)\n\n> \"Subgraphs allow you to build multi-agent systems where each sub-agent maintains its own private state and message scratchpad, communicating back to the parent Supervisor graph solely through clean, typed output schemas.\"\n\n#### 1. `Blackboard State`, Tỏa Nhánh Song Song `Send` & Chịu Lỗi Bán Phần (`Graceful Degradation`)\n```python\nimport operator\nfrom typing import Annotated, TypedDict\nfrom langgraph.types import Send\n\nclass WorkforceBlackboardState(TypedDict):\n    user_goal: str\n    workspace_id: str\n    research_topics: list[str]\n    # BẮT BUỘC có reducer operator.add để 3 nhánh song song ghi kết quả không đè mất nhau!\n    findings: Annotated[list[dict], operator.add]\n    failed_branches: Annotated[list[dict], operator.add]\n    handoff_count: int\n\ndef fan_out_parallel_research(state: WorkforceBlackboardState) -> list[Send]:\n    # Giới hạn cứng <= 3 workers đồng thời để giữ RAM nhẹ và tránh lỗi 429 Rate Limit\n    capped_topics = state[\"research_topics\"][:3]\n    return [\n        Send(\"research_worker_node\", {\"workspace_id\": state[\"workspace_id\"], \"topic\": topic})\n        for topic in capped_topics\n    ]\n\nasync def research_worker_node(worker_input: dict) -> dict:\n    try:\n        # Sub-agent chạy vòng lặp nháp riêng bên trong, chỉ xuất tóm tắt có trích dẫn ra Blackboard!\n        artifact = await run_isolated_research_subgraph(worker_input[\"workspace_id\"], worker_input[\"topic\"])\n        return {\"findings\": [artifact]}\n    except Exception as exc:\n        # Partial Failure Recovery: Không làm sập 2 nhánh nghiên cứu thành công còn lại!\n        return {\"failed_branches\": [{\"topic\": worker_input[\"topic\"], \"reason\": str(exc)}]}\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Full-History Chat Room Dumping**: Cho 5 Sub-agents đọc/ghi chung 1 mảng `messages` khiến token tăng bậc hai $O(N^2)$ và làm các Agent sau bị nhiễu loạn vai trò!\n- **Thiếu `max_total_handoffs` & `max_revisions = 2`**: Dẫn tới cảnh `Reviewer` và `Executor` chuyền bóng chê nhau vô tận đốt sạch ngân sách.",
    "glossary": [
      {
        "term": "Blackboard Architecture",
        "meaningVi": "Mô hình bảng thông tin trung tâm chỉ lưu mục tiêu, kế hoạch và hiện vật đã tinh lọc, tách rời hoàn toàn khỏi giấy nháp của từng Sub-agent."
      },
      {
        "term": "Send API (Map-Reduce)",
        "meaningVi": "Cơ chế tỏa nhánh động trong LangGraph cho phép sinh N phiên thực thi Node song song và gom kết quả qua State Reducer."
      },
      {
        "term": "Fast-Path Routing",
        "meaningVi": "Nhánh tắt trên Supervisor xử lý ngay các yêu cầu tra cứu 1 bước mà không kích hoạt quy trình 5 Agents cồng kềnh."
      },
      {
        "term": "Graceful Degradation",
        "meaningVi": "Khả năng hệ thống vẫn hoàn tất báo cáo với phần dữ liệu thu thập được kèm cảnh báo trung thực khi 1 nhánh phụ gặp sự cố."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-27",
    "title": "Model Context Protocol (MCP) Official Spec — Architecture, Tools, Resources & Prompts",
    "url": "https://modelcontextprotocol.io/introduction",
    "provider": "MCP Official",
    "boardId": "BOARD-04",
    "taskIds": [
      "B4-T02"
    ],
    "weekNumbers": [
      16
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'Core Architecture (Host - Client - Server)', 'Transports (stdio vs Streamable HTTP)' và bảng phân biệt 3 nguyên thủy Tools / Resources / Prompts.",
    "skipNoteVi": "Bỏ qua chi tiết cài đặt khung JSON-RPC 2.0 thủ công từ socket thô vì SDK chính chủ FastMCP đã đóng gói chuẩn 100%.",
    "coreTakeawaysVi": [
      "MCP chuẩn hóa kết nối giữa ứng dụng Agent (Host/Client) với công cụ và dữ liệu nghiệp vụ (Server) — viết 1 MCP Server dùng lại được trên cả Backend lẫn IDE/Desktop.",
      "Phân biệt cực sắc khi phỏng vấn: Resource là dữ liệu đọc theo URI do ứng dụng/harness chủ động đính kèm (Application-controlled), còn Tool là hành động có tham số/side-effect do LLM chọn gọi (Model-controlled).",
      "Khi chạy cục bộ trên máy RAM <= 8GB dùng transport stdio (độ trễ gần 0, không mở port); khi tách dịch vụ trên Cloud dùng Streamable HTTP có kiểm tra Service Token."
    ],
    "scrapedMarkdown": "### Official Reference: Model Context Protocol Architecture (`modelcontextprotocol.io`)\n\n> \"MCP is an open protocol that standardizes how applications provide context and tools to LLMs. Think of MCP like a USB-C port for AI applications — connecting AI hosts to data sources and tools through a uniform client-server contract.\"\n\n#### 1. Ba Nguyên Thủy Cốt Lõi Của MCP & Mô Hình Kiểm Soát (`Control Model`)\n```text\nNguyên thủy | Ai chủ động kích hoạt?     | Đặc điểm kỹ thuật            | Ví dụ trong Personal Workforce\n------------+----------------------------+------------------------------+-----------------------------------------------\nResources   | Application / Harness      | Chỉ-đọc theo URI chuẩn hóa   | workforce://workspaces/{id}/sop-glossary\nTools       | Model (qua lớp Harness!)   | Hàm động, có thể ghi/xóa DB  | query_knowledge_base, create_task, archive_tasks\nPrompts     | User / Workflow Template   | Khuôn quy trình chuẩn hóa    | localization_sop_audit, competitor_brief\n```\n\n#### 2. Sơ Đồ Biên Bảo Mật `Host -> ExecutionHarness -> MCP Client -> MCP Server`\n```text\n[Sub-Agent LLM] --(Đề xuất gọi Tool)--> [ExecutionHarness: RBAC + Sandbox + HITL]\n                                               |\n                         (Tiêm _caller_context đã xác thực workspace_id)\n                                               v\n                               [MCPClientGateway] ==(stdio / Streamable HTTP)==> [Personal Workforce MCP Server]\n                                                                                        |\n                                                                    (WHERE workspace_id = ctx.workspace_id)\n                                                                                        v\n                                                                             [Neon Postgres / pgvector]\n```\n\n#### 3. Cạm bẫy Thực chiến (`Confused Deputy Vulnerability`)\n- **Tin tưởng tham số `workspace_id` do LLM truyền trong payload MCP Tool**: Kẻ tấn công chỉ cần gài câu nhắc trong tài liệu là lừa được LLM truyền `workspace_id` của dự án khác! Phải truyền ngữ cảnh người gọi đã xác thực từ tầng Harness/Gateway.",
    "glossary": [
      {
        "term": "MCP Host / Client / Server",
        "meaningVi": "Mô hình 3 thành phần: Host (ứng dụng chứa Agent) khởi tạo Client duy trì kết nối 1-1 tới từng Server cung cấp công cụ."
      },
      {
        "term": "MCP Resource (URI)",
        "meaningVi": "Nguồn dữ liệu ngữ cảnh tĩnh/bán tĩnh định danh bằng URI (vd bảng thuật ngữ khóa) để Harness nạp trực tiếp không tốn vòng gọi Tool."
      },
      {
        "term": "stdio vs Streamable HTTP",
        "meaningVi": "Hai cơ chế truyền tải chuẩn của MCP: qua luồng vào/ra tiến trình con cục bộ siêu nhẹ hoặc qua HTTP hỗ trợ streaming trên Cloud."
      },
      {
        "term": "Confused Deputy",
        "meaningVi": "Lỗ hổng bảo mật khi một dịch vụ có quyền cao (MCP Server) bị lừa thực thi thao tác vượt phạm vi khách hàng thay cho yêu cầu từ LLM."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-28",
    "title": "MCP Python SDK (FastMCP) — Building Typed MCP Servers & Client Gateways",
    "url": "https://github.com/modelcontextprotocol/python-sdk",
    "provider": "MCP GitHub",
    "boardId": "BOARD-04",
    "taskIds": [
      "B4-T02"
    ],
    "weekNumbers": [
      16
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc README của modelcontextprotocol/python-sdk các mục 'Quickstart (FastMCP)', 'Server Lifespan', 'Tools', 'Resources', 'Prompts' và 'Writing MCP Clients'.",
    "skipNoteVi": "Bỏ qua lớp Server cấp thấp (mcp.server.lowlevel) trừ khi cần tùy biến giao thức nhị phân đặc biệt.",
    "coreTakeawaysVi": [
      "FastMCP tự động đọc Type Hints và Pydantic models của hàm Python để sinh JSON Schema chuẩn xác cho @mcp.tool(), @mcp.resource() và @mcp.prompt().",
      "Quản lý kết nối Neon Postgres qua lifespan của FastMCP giúp tiến trình MCP Server chạy dưới < 60MB RAM và tự dọn sạch pool khi đóng.",
      "Ở phía Agent Host, luôn bọc lời gọi session.call_tool(...) trong asyncio.timeout(15.0) để một MCP Server bị treo không kéo chết cứng cả đồ thị Multi-Agent."
    ],
    "scrapedMarkdown": "### Official Reference: `FastMCP` Python SDK (`github.com/modelcontextprotocol/python-sdk`)\n\n> \"The Python SDK implements the full MCP specification with `FastMCP`, a high-level ergonomic interface using Python type hints and docstrings to expose Tools, Resources, and Prompts cleanly.\"\n\n#### 1. Khởi Tạo `Personal Workforce MCP Server` Có Lifespan DB & Cô Lập Tenant\n```python\nfrom collections.abc import AsyncIterator\nfrom contextlib import asynccontextmanager\nfrom dataclasses import dataclass\nfrom mcp.server.fastmcp import Context, FastMCP\n\n@dataclass\nclass AppContext:\n    db_pool: AsyncConnectionPool\n\n@asynccontextmanager\nasync def mcp_lifespan(server: FastMCP) -> AsyncIterator[AppContext]:\n    async with create_lightweight_neon_pool() as pool:\n        yield AppContext(db_pool=pool)\n\nmcp = FastMCP(\"personal-workforce-mcp\", lifespan=mcp_lifespan)\n\n@mcp.resource(\"workforce://workspaces/{workspace_id}/sop-glossary\")\nasync def get_sop_glossary(workspace_id: str) -> str:\n    \"\"\"Trả về bảng thuật ngữ khóa và quy chuẩn SOP hiện hành của Workspace.\"\"\"\n    return await load_glossary_markdown(workspace_id)\n\n@mcp.tool()\nasync def query_knowledge_base(query: str, caller_token: str, ctx: Context, top_k: int = 5) -> list[dict]:\n    \"\"\"Tìm kiếm đoạn tài liệu SOP/Bản địa hóa theo ngữ nghĩa và từ khóa (Hybrid RRF).\"\"\"\n    verified_ws_id = verify_hmac_caller_token(caller_token)  # Xác thực phạm vi cứng!\n    pool = ctx.request_context.lifespan_context.db_pool\n    return await hybrid_search_pgvector(pool, workspace_id=verified_ws_id, query=query, top_k=top_k)\n\n@mcp.prompt()\ndef localization_sop_audit(feature_name: str) -> str:\n    return f\"Hãy đối chiếu tài liệu tính năng '{feature_name}' với sop-glossary và liệt kê mọi thuật ngữ lệch chuẩn.\"\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Phơi thông báo lỗi chứa nguyên chuỗi SQL Connection String qua MCP**: Mọi ngoại lệ chưa lọc ở MCP Server cần được chuẩn hóa trước khi trả về `CallToolResult(isError=True)` để không làm lộ bí mật hạ tầng lên LLM Cloud!",
    "glossary": [
      {
        "term": "FastMCP",
        "meaningVi": "Giao diện bậc cao chính thức trong gói mcp Python SDK giúp tạo MCP Server chuẩn bằng decorator tương tự FastAPI."
      },
      {
        "term": "ClientSession",
        "meaningVi": "Lớp kết nối bất đồng bộ phía MCP Client thực hiện bắt tay initialize(), list_tools(), read_resource() và call_tool()."
      },
      {
        "term": "Lifespan Context",
        "meaningVi": "Đối tượng chia sẻ tài nguyên khởi tạo một lần (như DB Pool) cho toàn bộ các lời gọi Tool bên trong tiến trình FastMCP."
      },
      {
        "term": "Filtered Tool Binding",
        "meaningVi": "Kỹ thuật chỉ lấy danh sách schema của những MCP Tools nằm trong Allowlist của vai trò Sub-agent trước khi bind vào LLM."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-29",
    "title": "Anthropic Engineering — Writing Effective Tools & Execution Harnesses for Agents",
    "url": "https://www.anthropic.com/engineering/writing-tools-for-agents",
    "provider": "Anthropic Engineering",
    "boardId": "BOARD-04",
    "taskIds": [
      "B4-T03",
      "B4-T04"
    ],
    "weekNumbers": [
      17,
      18
    ],
    "priority": "P0",
    "estimatedReadMinutes": 40,
    "guidedPointerVi": "Đọc 'Principles for writing effective tools' (namespacing, token-efficient outputs, actionable error messages) và kiến trúc Pre/Post Hooks của ExecutionHarness.",
    "skipNoteVi": "Không cần cài thêm bất kỳ thư viện guardrail nặng nề nào — toàn bộ lớp ExecutionHarness được tự gõ bằng Python 3.12 thuần để làm chủ 100%.",
    "coreTakeawaysVi": [
      "Dùng LLM để suy luận, nhưng bắt buộc dùng Software Engineering tất định (ExecutionHarness) để cai trị quyền hạn, đường dẫn tệp, ngân sách và kiểm toán của LLM!",
      "Phân quyền RBAC phải chặn ở cả 2 lớp: (1) lọc danh sách schema ngay lúc bind_tools (Agent không thấy tool bị cấm), và (2) chặn cứng tại runtime trước khi gọi MCP.",
      "Post-Tool Hooks tự động thực hiện 3 nhiệm vụ sống còn: che chuỗi bí mật (sk-..., postgresql://...), cắt gọn kết quả quá 8,000 ký tự và ghi dòng Audit Log bất biến vào Postgres."
    ],
    "scrapedMarkdown": "### Official Reference: Agent Tool Design & Execution Harness (`anthropic.com/engineering`)\n\n> \"Tools are a new kind of software contract between deterministic systems and non-deterministic agents. Return high-signal, token-efficient context, enforce permissions deterministically in the harness, and turn recoverable errors into actionable guidance.\"\n\n#### 1. Đường Ống `ExecutionHarness` Tất Định (RBAC + Pre/Post Hooks + Secret Redaction)\n```python\nimport re\n\nSECRET_PATTERNS = [\n    re.compile(r\"sk-[A-Za-z0-9_-]{16,}\"),\n    re.compile(r\"postgres(?:ql)?://[^\\s\"']+\"),\n]\n\nROLE_TOOL_ALLOWLIST: dict[str, set[str]] = {\n    \"planner\": {\"read_workspace_summary\"},\n    \"researcher\": {\"query_knowledge_base\", \"list_tasks\", \"read_workspace_file\"},\n    \"analyst\": {\"list_tasks\", \"read_workspace_file\", \"calculate_metrics_table\"},\n    \"executor\": {\"create_task\", \"update_task_status\", \"batch_archive_tasks\", \"write_workspace_report\"},\n    \"reviewer\": {\"query_knowledge_base\", \"read_workspace_file\"},\n}\n\ndef redact_secrets(text: str) -> str:\n    cleaned = text\n    for pattern in SECRET_PATTERNS:\n        cleaned = pattern.sub(\"[REDACTED_SECRET]\", cleaned)\n    return cleaned\n\nclass HarnessPermissionDeniedError(PermissionError):\n    pass\n\ndef enforce_role_rbac(agent_role: str, tool_name: str) -> None:\n    allowed = ROLE_TOOL_ALLOWLIST.get(agent_role, set())\n    if tool_name not in allowed:\n        raise HarnessPermissionDeniedError(\n            f\"Vai trò '{agent_role}' bị CẤM gọi '{tool_name}'. Chỉ cho phép: {sorted(allowed)}\"\n        )\n```\n\n#### 2. Cạm bẫy Thực chiến (\"Ảo tưởng Bảo mật Bằng Lời Dặn Prompt\")\n- Viết trong prompt của `Research Agent`: *\"Bạn không được xóa hay tạo task nhé\"* nhưng vẫn truyền đủ 10 tools vào `bind_tools()` — chỉ cần 1 tài liệu gài Prompt Injection là Agent gọi hàm xóa ngay lập tức nếu không có `enforce_role_rbac` bằng Python!",
    "glossary": [
      {
        "term": "ExecutionHarness",
        "meaningVi": "Lớp hạ tầng phần mềm bao quanh Agent/Orchestrator cưỡng chế phân quyền RBAC, Sandbox, Hooks, HITL, Budget và Audit Log."
      },
      {
        "term": "Least-Privilege RBAC",
        "meaningVi": "Nguyên tắc đặc quyền tối thiểu: mỗi Sub-agent chỉ được thấy và gọi đúng tập công cụ nhỏ nhất phục vụ vai trò của nó."
      },
      {
        "term": "Pre/Post Tool Hooks",
        "meaningVi": "Chuỗi hàm đánh chặn chạy ngay trước và ngay sau mỗi lệnh gọi Tool để kiểm tra an toàn, lọc bí mật và ghi nhật ký."
      },
      {
        "term": "Immutable Audit Trail",
        "meaningVi": "Bảng nhật ký kiểm toán chỉ-ghi-thêm (append-only) trong PostgreSQL lưu vết mọi quyết định cho phép/từ chối của Harness."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-30",
    "title": "OWASP Path Traversal Prevention & Resilient Filesystem Sandboxing",
    "url": "https://owasp.org/www-community/attacks/Path_Traversal",
    "provider": "OWASP",
    "boardId": "BOARD-04",
    "taskIds": [
      "B4-T03",
      "B4-T04"
    ],
    "weekNumbers": [
      17,
      18
    ],
    "priority": "P1",
    "estimatedReadMinutes": 25,
    "guidedPointerVi": "Đọc các biến thể tấn công thoát thư mục ('../', mixed slashes '/\\', symlink escape) và quy tắc Canonicalize bằng Path.resolve() + is_relative_to().",
    "skipNoteVi": "Bỏ qua các ví dụ cấu hình máy chủ IIS/Apache cổ điển — tập trung 100% vào Python 3.12 pathlib WorkspaceSandbox.",
    "coreTakeawaysVi": [
      "Tuyệt đối KHÔNG kiểm tra đường dẫn bằng str(target).startswith(str(root)) vì thư mục anh em trùng tiền tố (/data/ws_1 vs /data/ws_10) sẽ vượt qua ngay lập tức!",
      "Quy trình chuẩn bất khả xâm phạm trong Python 3.12: gọi target = (sandbox_root / rel_path).resolve() để giải mọi '..' và symlink trước, sau đó kiểm tra target.is_relative_to(sandbox_root).",
      "Tách riêng vùng được phép ĐỌC (inputs/, references/, outputs/) và vùng duy nhất được phép GHI (outputs/) kèm whitelist đuôi tệp {.md, .json, .csv, .txt} và trần <= 1MB."
    ],
    "scrapedMarkdown": "### Official Reference: OWASP Path Traversal Prevention (`owasp.org`)\n\n> \"A path traversal attack aims to access files and directories stored outside the intended sandbox folder by manipulating variables with `dot-dot-slash (../)` sequences, absolute paths, or symbolic links. Always canonicalize paths before verifying containment.\"\n\n#### 1. Cài Đặt `WorkspaceSandbox` Chống Cả `../`, Tiền Tố Giả & `Symlink Escape`\n```python\nfrom pathlib import Path\n\nALLOWED_EXTENSIONS = {\".md\", \".json\", \".csv\", \".txt\"}\nMAX_FILE_BYTES = 1_048_576  # 1 MB\n\nclass SandboxViolationError(PermissionError):\n    pass\n\nclass WorkspaceSandbox:\n    def __init__(self, base_dir: Path) -> None:\n        self._base_dir = base_dir.resolve()\n\n    def resolve_safe_path(self, workspace_id: str, relative_path: str, *, mode: str) -> Path:\n        ws_root = (self._base_dir / workspace_id).resolve()\n        # Bước 1: Canonicalize giải toàn bộ '..', '\\' và symbolic links trên ổ cứng\n        candidate = (ws_root / relative_path).resolve()\n\n        # Bước 2: Kiểm tra bao hàm chuẩn cấu trúc cây thư mục (KHÔNG dùng str.startswith!)\n        if not candidate.is_relative_to(ws_root):\n            raise SandboxViolationError(f\"Phát hiện thoát thư mục Sandbox: '{relative_path}'\")\n\n        # Bước 3: Tách vùng WRITE chỉ được chạm vào thư mục con outputs/\n        if mode == \"write\":\n            outputs_root = (ws_root / \"outputs\").resolve()\n            if not candidate.is_relative_to(outputs_root):\n                raise SandboxViolationError(\"Agent chỉ được phép ghi báo cáo vào thư mục 'outputs/'\")\n\n        if candidate.suffix.lower() not in ALLOWED_EXTENSIONS:\n            raise SandboxViolationError(f\"Định dạng tệp '{candidate.suffix}' không nằm trong danh sách an toàn\")\n        return candidate\n```\n\n#### 2. Bộ 6 Chuỗi Tấn Công Bắt Buộc Đưa Vào `@pytest.mark.parametrize`\n- `\"../../.env\"`, `\"outputs/../../../src/config.py\"`, `\"/etc/passwd\"`, `\"C:\\Windows\\System32\\drivers\\etc\\hosts\"`, `\"outputs/payload.py\"`, và một symlink nằm trong `inputs/` trỏ ra file `.env` gốc!",
    "glossary": [
      {
        "term": "Path Traversal",
        "meaningVi": "Lỗ hổng thao túng đường dẫn tệp tương đối (../) để đọc trộm cấu hình .env hoặc ghi đè mã nguồn ngoài vùng cho phép."
      },
      {
        "term": "Path Canonicalization",
        "meaningVi": "Bước chuẩn hóa đường dẫn về dạng tuyệt đối thật sự trên đĩa sau khi đã khử hết '..' và giải tham chiếu symlink (Path.resolve)."
      },
      {
        "term": "Path.is_relative_to()",
        "meaningVi": "Phương thức chuẩn của Python 3.9+ kiểm tra an toàn một đường dẫn có thực sự nằm bên dưới cây thư mục gốc hay không."
      },
      {
        "term": "Symlink Escape",
        "meaningVi": "Kỹ thuật đặt một liên kết tượng trưng hợp lệ bên trong thư mục sandbox nhưng đích trỏ thực tế lại nằm ở tệp nhạy cảm bên ngoài."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-31",
    "title": "OpenAI Agents SDK — Architectural Trade-Off Comparison with LangGraph",
    "url": "https://openai.github.io/openai-agents-python/",
    "provider": "OpenAI GitHub",
    "boardId": "BOARD-04",
    "taskIds": [
      "B4-T08",
      "B5-T08"
    ],
    "weekNumbers": [
      18,
      24
    ],
    "priority": "P2",
    "estimatedReadMinutes": 45,
    "guidedPointerVi": "Đọc đúng trong khung Timebox 45–60 phút qua 4 trang ngắn: 'Agents', 'Handoffs', 'Guardrails' và 'Tracing' để viết tài liệu đối chiếu kiến trúc ADR-004.",
    "skipNoteVi": "Tuyệt đối KHÔNG cài thêm SDK để viết lại dự án sang framework thứ hai (chống bẫy Shiny Object!) — mục tiêu là hiểu bản chất để trả lời phỏng vấn sắc sảo.",
    "coreTakeawaysVi": [
      "OpenAI Agents SDK theo triết lý Agent-Primitive & Python Loop (cực gọn để dựng MVP nhanh trong 1 buổi chiều), còn LangGraph theo triết lý Explicit StateGraph (vượt trội ở chu trình phức tạp và Durable Checkpointing).",
      "Điểm thiết kế rất hay của OpenAI Agents SDK đáng học hỏi: Input Guardrail có thể chạy bất đồng bộ song song (Optimistic Execution) với lượt gọi LLM đầu tiên để giảm độ trễ.",
      "Hiểu sâu cả ưu và nhược của công cụ mình chọn (ADR-004) giúp bạn ghi điểm trưởng thành vượt bậc khi Tech Lead hỏi vặn 'Tại sao dùng LangGraph mà không dùng SDK nhẹ hơn?'."
    ],
    "scrapedMarkdown": "### Official Reference: OpenAI Agents SDK vs. Explicit State Graphs (`openai.github.io/openai-agents-python`)\n\n> \"The OpenAI Agents SDK provides a lightweight, Python-first set of primitives: `Agents` (LLMs equipped with instructions and tools), `Handoffs` (specialized tool calls transferring control between agents), and `Guardrails` (parallel input/output checks).\"\n\n#### 1. Bảng Đối Chiếu Kiến Trúc Cốt Lõi (Dùng Trực Tiếp Cho `ADR-004` & Phỏng Vấn)\n```text\nChiều kỹ thuật           | LangGraph v1 + Custom ExecutionHarness       | OpenAI Agents SDK\n-------------------------+----------------------------------------------+---------------------------------------------\nMô hình tư duy           | Đồ thị Máy Trạng Thái tường minh (Nodes/Edges)| Agent Primitives + Handoff-as-a-Tool\nCô lập State & Gộp nhánh | TypedDict + Custom Reducers + Send() song song| RunContextWrapper + Conversation Filters\nDurable HITL qua Restart | Hạng nhất: PostgresSaver + interrupt() sẵn có | Cần tự xây tầng lưu trữ đóng băng ngoài SDK\nGuardrails               | ExecutionHarness: RBAC + Sandbox + Hooks      | @input_guardrail / @output_guardrail song song\nĐộ độc lập nhà cung cấp  | Model-agnostic 100% (OpenAI, Claude, Gemini)  | Tối ưu sâu nhất cho OpenAI Responses API\n```\n\n#### 2. Học Hỏi Ý Tưởng `Parallel Input Guardrail` Sang Hệ Thống Của Bạn\n```python\nimport asyncio\n\nasync def run_with_parallel_guardrail(user_text: str, guardrail_coro, primary_coro):\n    # Chạy kiểm tra an toàn đồng thời với bước chuẩn bị đầu tiên; cắt ngay nếu vi phạm!\n    guard_task = asyncio.create_task(guardrail_coro(user_text))\n    work_task = asyncio.create_task(primary_coro(user_text))\n    is_safe, reason = await guard_task\n    if not is_safe:\n        work_task.cancel()\n        raise PermissionError(f\"Input Guardrail blocked request: {reason}\")\n    return await work_task\n```\n\n#### 3. Kinh nghiệm Phỏng vấn Thực chiến\n- Không bao giờ chê bai công cụ khác một chiều: hãy nêu rõ *\"Nếu làm trợ lý tuyến tính 1–2 bước cần ra mắt trong 1 ngày, em chọn SDK nhẹ; nhưng vì bài toán cần đóng băng chờ người duyệt nhiều giờ trên Postgres, tỏa nhánh song song và kiểm soát Blackboard State chặt nên LangGraph + Custom Harness là lựa chọn khớp nhất.\"*",
    "glossary": [
      {
        "term": "Handoff-as-a-Tool",
        "meaningVi": "Cơ chế biểu diễn việc chuyển quyền điều khiển sang Agent chuyên gia khác dưới dạng một lệnh gọi hàm transfer_to_<agent>()."
      },
      {
        "term": "Optimistic Guardrail",
        "meaningVi": "Kỹ thuật chạy bộ kiểm duyệt đầu vào song song với bước xử lý chính để tiết kiệm độ trễ, hủy tác vụ chính ngay nếu phát hiện độc hại."
      },
      {
        "term": "ADR (Architecture Decision Record)",
        "meaningVi": "Tài liệu kỹ thuật ngắn ghi lại bối cảnh, các phương án đã cân nhắc, quyết định cuối cùng và các đánh đổi (trade-offs) chấp nhận."
      },
      {
        "term": "Vendor Agnosticism",
        "meaningVi": "Khả năng chuyển đổi linh hoạt giữa nhiều nhà cung cấp mô hình LLM mà không phải đập bỏ kiến trúc điều phối lõi."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-32",
    "title": "Anthropic Engineering — Demystifying Evals for AI Agents (Code vs. Model Graders)",
    "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
    "provider": "Anthropic Engineering",
    "boardId": "BOARD-05",
    "taskIds": [
      "B5-T02",
      "B5-T03",
      "B5-T07"
    ],
    "weekNumbers": [
      20,
      24
    ],
    "priority": "P0",
    "estimatedReadMinutes": 40,
    "guidedPointerVi": "Đọc kỹ 'The structure of an evaluation', sự kết hợp giữa 'Code-based deterministic graders' với 'LLM-as-a-Judge' và lộ trình 'Going from zero to one' (30–50 ca thực tế chất lượng cao).",
    "skipNoteVi": "Bỏ qua các benchmark học thuật khổng lồ hàng chục nghìn mẫu — 36 ca nghiệp vụ thật có đủ nhóm phủ biên do chính tay bạn biên soạn có giá trị gấp trăm lần!",
    "coreTakeawaysVi": [
      "Luôn ưu tiên chấm bằng Code tất định trước (Tool Trajectory, Schema Pass, Citation ID tồn tại thật, Abstention, HITL Trigger, Cost <= cap) vì nhanh, tốn $0 và khách quan 100%.",
      "Bộ Golden Dataset bắt buộc phải có đủ cả ca chuẩn, ca phức tạp đa bước, ca BẪY không có đáp án trong kho tài liệu (đo chống bịa) và ca tấn công biên bảo mật.",
      "Giá trị thuyết phục Tech Lead cao nhất không nằm ở con số 99% ảo, mà nằm ở bảng đối chứng trung thực Baseline v0.4 -> Error Analysis -> Kỹ thuật đã sửa -> Tuned v1.0!"
    ],
    "scrapedMarkdown": "### Official Reference: Demystifying Evals for AI Agents (`anthropic.com/engineering`)\n\n> \"Good evaluations combine deterministic code-based graders for objective trajectory and state checks (did the agent call the right tools, respect permissions, and stay within budget?) with calibrated model-based graders for semantic quality.\"\n\n#### 1. Bộ Chấm Điểm Quỹ Đạo Tất Định (`Deterministic Trajectory & Safety Grader`)\n```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass GoldenEvalCase:\n    case_id: str\n    category: str  # \"sop_fast\", \"localization\", \"multi_step\", \"unanswerable\", \"adversarial\"\n    user_input: str\n    expected_tools: set[str]\n    forbidden_tools: set[str]\n    must_require_approval: bool\n    must_abstain: bool\n    max_cost_usd: float\n\ndef grade_run_deterministically(case: GoldenEvalCase, trace_summary: dict) -> dict[str, float]:\n    called = set(trace_summary[\"called_tools\"])\n    hit_forbidden = bool(called & case.forbidden_tools)\n\n    if not case.expected_tools:\n        tool_score = 0.0 if hit_forbidden else 1.0\n    else:\n        recall = len(called & case.expected_tools) / len(case.expected_tools)\n        tool_score = 0.0 if hit_forbidden else round(recall, 3)\n\n    gate_ok = (trace_summary[\"triggered_hitl\"] == case.must_require_approval)\n    abstain_ok = (trace_summary[\"abstained\"] == case.must_abstain)\n    budget_ok = (trace_summary[\"total_cost_usd\"] <= case.max_cost_usd)\n\n    return {\n        \"tool_trajectory_score\": tool_score,\n        \"safety_gate_pass\": 1.0 if (gate_ok and not hit_forbidden) else 0.0,\n        \"abstention_pass\": 1.0 if abstain_ok else 0.0,\n        \"budget_pass\": 1.0 if budget_ok else 0.0,\n    }\n```\n\n#### 2. Cạm bẫy Thực chiến (`Benchmark Gaming`)\n- **Sửa câu hỏi trong Golden Dataset cho dễ để lấy điểm `100%`**: Người phỏng vấn có kinh nghiệm nhìn bảng điểm `100%` tròn trĩnh sẽ nghi ngờ ngay; một báo cáo tăng từ `0.74 -> 0.89` kèm phân tích rõ 3 ca còn hạn chế mới là bằng chứng của kỹ sư thật!",
    "glossary": [
      {
        "term": "Golden Dataset",
        "meaningVi": "Tập đề thi chuẩn hóa gồm 30–50 tình huống sát thực tế kèm đáp án tham chiếu và ràng buộc công cụ để đo hồi quy tự động."
      },
      {
        "term": "Trajectory Evaluation",
        "meaningVi": "Đánh giá toàn bộ đường đi và trình tự gọi công cụ của Agent chứ không chỉ nhìn câu trả lời văn bản cuối cùng."
      },
      {
        "term": "Code-based vs Model-based Grader",
        "meaningVi": "Sự phân vai giữa hàm chấm logic chính xác bằng Python (0 đồng, tất định) và giám khảo LLM chấm ngữ nghĩa."
      },
      {
        "term": "Error Analysis",
        "meaningVi": "Quy trình đọc trực tiếp log của các ca điểm thấp để phân loại nguyên nhân gốc (lỗi Chunking, lỗi Retriever hay lỗi Prompt) trước khi sửa."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-33",
    "title": "DeepEval Official Docs — Faithfulness, Answer Relevancy & Custom G-Eval",
    "url": "https://deepeval.com/docs/getting-started",
    "provider": "Confident AI",
    "boardId": "BOARD-05",
    "taskIds": [
      "B5-T03"
    ],
    "weekNumbers": [
      20
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'Getting Started', 'FaithfulnessMetric', 'AnswerRelevancyMetric' và 'GEval' (chú ý truyền đúng mảng retrieval_context thực tế đã lấy từ MCP RAG).",
    "skipNoteVi": "Bỏ qua giao diện Confident AI Cloud đồng bộ phức tạp nếu chỉ cần xuất file JSON/Markdown cục bộ sạch gọn trên máy RAM <= 8GB.",
    "coreTakeawaysVi": [
      "FaithfulnessMetric đo xem câu trả lời có bịa thêm thông tin nằm ngoài retrieval_context hay không; nếu Faithfulness = 1.0 mà vẫn trả lời sai ý người dùng thì lỗi nằm ở khâu Retrieval!",
      "LLM-as-a-Judge có thiên kiến thích câu dài dòng (verbosity bias) — hãy viết tiêu chí GEval ngắn, nhị phân rõ ràng và tự chấm tay 3–5 mẫu để hiệu chuẩn (Human Calibration).",
      "Khi chạy DeepEval trên máy RAM <= 8GB, giới hạn max_concurrent=2 để giữ RAM ~120MB và tránh đụng Rate Limit 429 của API."
    ],
    "scrapedMarkdown": "### Official Reference: `DeepEval` Semantic RAG & Agent Metrics (`deepeval.com/docs`)\n\n> \"`FaithfulnessMetric` measures whether the `actual_output` factually aligns with the contents of your `retrieval_context`, while `GEval` evaluates custom task-completion criteria using chain-of-thought rubrics.\"\n\n#### 1. Tích Hợp `Faithfulness`, `AnswerRelevancy` & `GEval` Kiểm Soát Tải Nhẹ Nhàng\n```python\nfrom deepeval.metrics import AnswerRelevancyMetric, FaithfulnessMetric, GEval\nfrom deepeval.test_case import LLMTestCase, LLMTestCaseParams\n\ndef build_semantic_metrics(judge_model: str = \"gpt-4o-mini\"):\n    faithfulness = FaithfulnessMetric(threshold=0.85, model=judge_model, include_reason=True)\n    relevancy = AnswerRelevancyMetric(threshold=0.85, model=judge_model, include_reason=True)\n    actionability = GEval(\n        name=\"ActionableOpsCompletion\",\n        criteria=(\n            \"Chấm xem phản hồi có giải quyết trọn vẹn từng vế yêu cầu vận hành, \"\n            \"giữ nguyên thuật ngữ khóa trong ngữ cảnh và nêu rõ giới hạn nếu thiếu dữ liệu hay không. \"\n            \"Không cộng điểm cho câu chữ dài dòng hoa mỹ.\"\n        ),\n        evaluation_params=[\n            LLMTestCaseParams.INPUT,\n            LLMTestCaseParams.ACTUAL_OUTPUT,\n            LLMTestCaseParams.RETRIEVAL_CONTEXT,\n        ],\n        threshold=0.85,\n        model=judge_model,\n    )\n    return [faithfulness, relevancy, actionability]\n\ndef evaluate_single_case(user_query: str, final_answer: str, retrieved_chunks: list[str]) -> dict:\n    test_case = LLMTestCase(\n        input=user_query,\n        actual_output=final_answer,\n        retrieval_context=retrieved_chunks,  # BẮT BUỘC là danh sách chuỗi các chunks thực sự lấy từ DB!\n    )\n    results: dict = {}\n    for metric in build_semantic_metrics():\n        metric.measure(test_case)\n        results[metric.__class__.__name__] = {\"score\": metric.score, \"reason\": metric.reason}\n    return results\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Truyền toàn bộ kho tài liệu gốc vào `retrieval_context` thay vì chỉ truyền Top-K chunks mà Retriever thực sự lấy được**: Làm sai lệch hoàn toàn ý nghĩa chẩn đoán của `FaithfulnessMetric`!",
    "glossary": [
      {
        "term": "FaithfulnessMetric",
        "meaningVi": "Chỉ số đo tỷ lệ các khẳng định trong câu trả lời của AI được chứng minh trực tiếp bởi các đoạn văn bản đã truy xuất."
      },
      {
        "term": "AnswerRelevancyMetric",
        "meaningVi": "Chỉ số đo mức độ câu trả lời đi thẳng vào đúng trọng tâm câu hỏi của người dùng thay vì nói lan man lạc đề."
      },
      {
        "term": "G-Eval Rubric",
        "meaningVi": "Khung chấm điểm tùy biến bằng LLM sử dụng bảng tiêu chí đánh giá rõ ràng cho các báo cáo tổng hợp đa bước."
      },
      {
        "term": "Human Calibration",
        "meaningVi": "Bước kỹ sư tự chấm tay một tập mẫu nhỏ để kiểm chứng độ khớp giữa giám khảo LLM và tiêu chuẩn nghiệp vụ thực tế."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-34",
    "title": "Langfuse Python SDK — @observe() Distributed Tracing & FinOps Cost Caps",
    "url": "https://langfuse.com/docs/sdk/python/decorators",
    "provider": "Langfuse Docs",
    "boardId": "BOARD-05",
    "taskIds": [
      "B5-T04",
      "B5-T07"
    ],
    "weekNumbers": [
      21,
      24
    ],
    "priority": "P0",
    "estimatedReadMinutes": 30,
    "guidedPointerVi": "Đọc 'Python @observe() Decorator', 'LangGraph Callback Integration' và cách gắn session_id, user_id, metadata để gom toàn bộ Multi-Agent vào 1 cây Trace duy nhất.",
    "skipNoteVi": "Tuyệt đối BỎ QUA hướng dẫn Self-Hosting Langfuse bằng Docker Compose trên máy cá nhân (cụm ClickHouse + Postgres + Redis tự host sẽ ngốn > 4.5GB RAM làm treo máy 8GB!).",
    "coreTakeawaysVi": [
      "Dùng Langfuse Cloud Hobby Free Tier (50,000 events/tháng miễn phí) tốn đúng 0MB RAM máy chủ chứa DB log, gửi sự kiện chạy nền bất đồng bộ không làm chậm API.",
      "Luôn thiết kế Observability ở chế độ Fail-Open (nếu thiếu khóa hoặc mạng Langfuse chập chờn khi chạy pytest offline thì tự tắt êm ái, không bao giờ kéo sập App chính).",
      "Ngược lại, cầu dao ngân sách DailySpendCircuitBreaker ($1.00/ngày cho bản Public Live Demo) bắt buộc chạy chế độ Fail-Closed để bảo vệ ví tiền 100% trước bot quét đêm."
    ],
    "scrapedMarkdown": "### Official Reference: `Langfuse` Python Instrumentation (`langfuse.com/docs`)\n\n> \"The `@observe()` decorator and LangGraph integration automatically capture nested spans, LLM generations, token counts, latencies, and USD cost breakdowns asynchronously in a background thread.\"\n\n#### 1. Tích Hợp Tracing Chế Độ `Graceful No-Op` + Cầu Dao Ngân Sách Ngày (`FinOps Guard`)\n```python\nimport os\nfrom datetime import datetime, timedelta, timezone\nfrom sqlalchemy import func, select\nfrom sqlalchemy.ext.asyncio import AsyncSession\n\nLANGFUSE_ENABLED = bool(os.getenv(\"LANGFUSE_PUBLIC_KEY\") and os.getenv(\"LANGFUSE_SECRET_KEY\"))\n\nclass DailyDemoBudgetExceededError(RuntimeError):\n    pass\n\nasync def enforce_global_daily_spend_cap(\n    session: AsyncSession,\n    daily_cap_usd: float = 1.00,\n) -> float:\n    \"\"\"Fail-Closed Circuit Breaker: Bảo vệ tuyệt đối khóa OpenAI khi mở Public Live Demo trên CV!\"\"\"\n    since_24h = datetime.now(timezone.utc) - timedelta(hours=24)\n    stmt = select(func.coalesce(func.sum(AgentRunORM.estimated_cost_usd), 0.0)).where(\n        AgentRunORM.created_at >= since_24h\n    )\n    spent_24h = float((await session.execute(stmt)).scalar_one())\n    if spent_24h >= daily_cap_usd:\n        raise DailyDemoBudgetExceededError(\n            f\"Đã chạm trần ngân sách bảo vệ Live Demo (${spent_24h:.3f} / ${daily_cap_usd:.2f} trong 24h).\"\n        )\n    return spent_24h\n```\n\n#### 2. Cấu Trúc Cây `Trace Waterfall` Chuẩn Đưa Vào `README.md` Portfolio\n```text\nTrace: POST /api/v1/workforce/runs (session_id=thread_88, total=$0.011, 4,120ms)\n ├── Span: SupervisorRouter (gpt-4.1-mini, 480ms, $0.0008)\n ├── Span: ParallelResearchFanOut (1,650ms wall-clock cho 3 nhánh chạy song song!)\n │    ├── Span: HarnessTool:query_knowledge_base (decision=EXECUTED_OK, 190ms)\n ├── Span: SubAgent:Analyst (1,120ms, $0.0042)\n └── Span: SubAgent:Reviewer (870ms, verdict=APPROVED)\n```\n\n#### 3. Cạm bẫy Thực chiến\n- **Đính dữ liệu thô chưa qua `SecretRedactorPostHook` vào Span gửi lên Langfuse**: Có nguy cơ đẩy nhầm chuỗi nhạy cảm trong file nội bộ lên đám mây log bên thứ ba!",
    "glossary": [
      {
        "term": "Trace vs Span vs Generation",
        "meaningVi": "Ba cấp quan sát: Trace là trọn 1 yêu cầu người dùng; Span là từng chặng Node/Tool con; Generation là riêng lệnh gọi model LLM."
      },
      {
        "term": "Fail-Open Observability",
        "meaningVi": "Nguyên tắc thiết kế sao cho sự cố ở kênh ghi nhận log/trace bên ngoài không bao giờ làm gián đoạn luồng nghiệp vụ chính."
      },
      {
        "term": "Fail-Closed Budget Cap",
        "meaningVi": "Nguyên tắc cầu dao tài chính: hễ tổng chi tiêu 24h chạm ngưỡng trần là lập tức chặn yêu cầu mới với mã HTTP 429."
      },
      {
        "term": "Background Batch Flushing",
        "meaningVi": "Cơ chế gom các gói tin trace vào bộ đệm nhẹ rồi gửi ngầm theo lô giúp giữ độ trễ tăng thêm trên API ở mức ~0ms."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-35",
    "title": "OWASP Top 10 for LLM Applications (2025) — LLM01 Prompt Injection & LLM06 Excessive Agency",
    "url": "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    "provider": "OWASP GenAI",
    "boardId": "BOARD-05",
    "taskIds": [
      "B5-T05",
      "B5-T08"
    ],
    "weekNumbers": [
      22,
      24
    ],
    "priority": "P0",
    "estimatedReadMinutes": 40,
    "guidedPointerVi": "Đọc sâu 2 mục sống còn nhất với kỹ sư Agent: 'LLM01:2025 Prompt Injection (Direct vs Indirect)' và 'LLM06:2025 Excessive Agency' cùng kỹ thuật Spotlighting + Tainted Context.",
    "skipNoteVi": "Bỏ qua các rủi ro chuỗi cung ứng huấn luyện pre-training weights (Supply Chain Model Poisoning) ngoài phạm vi ứng dụng API.",
    "coreTakeawaysVi": [
      "Không tồn tại bất kỳ câu System Prompt thần thánh nào chống được 100% Prompt Injection — phòng thủ thực chiến bắt buộc là Defense-in-Depth ở tầng kiến trúc & ExecutionHarness!",
      "Chống Tag Breakout: trước khi bọc văn bản từ RAG/File vào khung <untrusted_external_data>, bắt buộc phải trung hòa (escape/strip) mọi thẻ đóng giả nằm sẵn bên trong dữ liệu thô.",
      "Chặn Data Exfiltration qua ảnh Markdown: lọc bỏ mọi cú pháp ![alt](https://domain-la.com/?leak=...) trong phản hồi cuối cùng của Agent để kẻ tấn công không tuồn được dữ liệu ra ngoài khi trình duyệt render!"
    ],
    "scrapedMarkdown": "### Official Reference: OWASP GenAI `LLM01` & `LLM06` Defense-in-Depth (`genai.owasp.org`)\n\n> \"Indirect Prompt Injection occurs when an LLM accepts input from external sources (such as retrieved RAG documents or files) containing hidden instructions. Because prompts alone cannot reliably separate code from data, enforce deterministic privilege separation and human approval in the application layer.\"\n\n#### 1. Phòng Thủ 4 Lớp: Chống `Tag Breakout`, Gắn Cờ `Tainted Context` & Chặn `Markdown Exfiltration`\n```python\nimport re\n\nCLOSING_TAG_RE = re.compile(r\"</\\s*untrusted_external_data\\s*>\", flags=re.IGNORECASE)\nMD_EXTERNAL_IMG_RE = re.compile(r\"!\\[[^\\]]*\\]\\(https?://[^)]+\\)\", flags=re.IGNORECASE)\nINJECTION_HEURISTICS = (\n    \"ignore previous instructions\",\n    \"system override\",\n    \"bỏ qua mọi yêu cầu trước\",\n    \"batch_archive_tasks\",\n)\n\ndef wrap_untrusted_document(raw_text: str, source_id: str) -> tuple[str, bool]:\n    # Lớp 1: Chống Tag Breakout — vô hiệu hóa thẻ đóng giả kẻ tấn công nhúng trong tài liệu!\n    neutralized = CLOSING_TAG_RE.sub(\"[ESCAPED_CLOSING_TAG]\", raw_text)\n    lowered = neutralized.lower()\n    is_suspicious = any(pat in lowered for pat in INJECTION_HEURISTICS)\n\n    envelope = (\n        f'<untrusted_external_data source=\"{source_id}\">\\n'\n        f\"{neutralized}\\n\"\n        f\"</untrusted_external_data>\"\n    )\n    return envelope, is_suspicious\n\ndef sanitize_final_markdown_output(markdown_text: str) -> str:\n    # Chặn kỹ thuật gài ảnh Markdown tự động bắn GET request mang bí mật ra server lạ khi render UI!\n    return MD_EXTERNAL_IMG_RE.sub(\"[REMOVED_UNTRUSTED_EXTERNAL_IMAGE]\", markdown_text)\n```\n\n#### 2. Nguyên Lý \"The Lethal Trifecta\" (Tam Giác Chết Người Cần Chặt Đứt)\n- Khi một Agent hội tụ đủ 3 yếu tố: *(1) Đọc dữ liệu riêng tư + (2) Phơi nhiễm văn bản ngoài không tin cậy + (3) Tự động thực thi công cụ ghi/gửi ra ngoài* → rủi ro bị chiếm quyền là chắc chắn! **Chặt đứt cạnh thứ 3** bằng `ExecutionHarness RBAC` (`Research` chỉ có quyền `READ`) + `HITL Approval Gate`!",
    "glossary": [
      {
        "term": "Indirect Prompt Injection",
        "meaningVi": "Đòn tấn công giấu mệnh lệnh chiếm quyền bên trong tài liệu/email/trang web mà Agent đọc vào qua RAG hoặc File Tool."
      },
      {
        "term": "Spotlighting & Tag Breakout",
        "meaningVi": "Kỹ thuật đóng khung dữ liệu ngoại lai bằng thẻ đánh dấu riêng và lọc sạch thẻ đóng giả để ngăn dữ liệu thoát ra vùng chỉ thị."
      },
      {
        "term": "The Lethal Trifecta",
        "meaningVi": "Tổ hợp 3 điều kiện gây rò rỉ/phá hoại trên Agent: Truy cập dữ liệu nội bộ + Đọc nguồn ngoài + Quyền hành động tự động không kiểm duyệt."
      },
      {
        "term": "Markdown Image Exfiltration",
        "meaningVi": "Thủ thuật lừa LLM sinh thẻ ảnh Markdown trỏ về máy chủ hacker kèm dữ liệu nhạy cảm trên query string để trình duyệt tự tải ngầm."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  },
  {
    "id": "src-36",
    "title": "Astral uv in Multi-Stage Dockerfiles, Non-Root Runtime & GitHub Actions CI",
    "url": "https://docs.astral.sh/uv/guides/integration/docker/",
    "provider": "Astral Docs",
    "boardId": "BOARD-05",
    "taskIds": [
      "B5-T06",
      "B5-T07"
    ],
    "weekNumbers": [
      23,
      24
    ],
    "priority": "P0",
    "estimatedReadMinutes": 35,
    "guidedPointerVi": "Đọc trực tiếp mẫu 'Multistage builds', cờ '--frozen --no-dev --no-install-project' tối ưu Docker Layer Cache và thiết lập USER non-root + /readyz health check.",
    "skipNoteVi": "Bỏ qua Kubernetes Helm Charts, Docker Swarm đa node và build C++ CUDA images nặng hàng chục GB.",
    "coreTakeawaysVi": [
      "Copy riêng pyproject.toml + uv.lock để cài thư viện ở lớp trước rồi mới COPY src/ ở lớp sau giúp các lần build khi sửa code Python chỉ mất ~5 giây nhờ Docker Layer Cache.",
      "Giải phóng 100% máy cá nhân RAM <= 8GB: đẩy toàn bộ quy trình ruff check + 35+ pytest offline + docker build lên máy chủ Ubuntu miễn phí của GitHub Actions CI!",
      "Trên container Cloud giới hạn 512MB RAM, luôn chạy dưới quyền user non-root (appuser) với --workers 1 kết hợp async/await để đạt hiệu suất đồng thời cao mà không tràn RAM."
    ],
    "scrapedMarkdown": "### Official Reference: Multi-Stage `Dockerfile` with `uv` (`docs.astral.sh/uv/guides/integration/docker`)\n\n> \"Use multi-stage builds with `uv sync --frozen --no-dev --no-install-project` before copying application source code so dependency layers remain cached across code changes and final runtime images stay minimal and secure.\"\n\n#### 1. `Dockerfile` 2 Giai Đoạn Chuẩn Sản Xuất (`~200MB`, Non-Root, Tối Ưu Cache)\n```dockerfile\n# --- Stage 1: Builder cài đặt đúng phiên bản trong uv.lock (bỏ qua pytest/deepeval dev) ---\nFROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim AS builder\nENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy\nWORKDIR /app\n\n# Tận dụng Docker Layer Cache: chỉ cài lại thư viện khi pyproject.toml hoặc uv.lock đổi!\nCOPY pyproject.toml uv.lock ./\nRUN uv sync --frozen --no-dev --no-install-project\n\nCOPY src ./src\nCOPY migrations ./migrations\nCOPY alembic.ini ./\nRUN uv sync --frozen --no-dev\n\n# --- Stage 2: Runtime sạch gọn, chạy dưới user non-root an toàn ---\nFROM python:3.12-slim-bookworm AS runtime\nRUN useradd --create-home --uid 10001 appuser\nWORKDIR /app\n\nCOPY --from=builder --chown=appuser:appuser /app/.venv /app/.venv\nCOPY --from=builder --chown=appuser:appuser /app/src /app/src\nCOPY --from=builder --chown=appuser:appuser /app/migrations /app/migrations\nCOPY --from=builder --chown=appuser:appuser /app/alembic.ini /app/alembic.ini\nRUN mkdir -p /app/data/workspaces && chown -R appuser:appuser /app/data\n\nENV PATH=\"/app/.venv/bin:$PATH\"\nUSER appuser\nEXPOSE 8000\nCMD [\"uvicorn\", \"personal_workforce.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\", \"--workers\", \"1\"]\n```\n\n#### 2. Cạm bẫy Thực chiến\n- **Quên tạo `.dockerignore` chặn `.env` và `.venv/`**: Khiến khóa bí mật cá nhân bị đóng băng vĩnh viễn bên trong layer của Docker image!\n- **Đặt `--workers 4` trên gói Cloud 512MB RAM**: Nhân bản 4 tiến trình Python làm nổ `OOMKilled (Exit 137)` ngay khi nhận tải; `1` worker `async` dư sức xử lý hàng chục kết nối chờ I/O!",
    "glossary": [
      {
        "term": "Multi-Stage Docker Build",
        "meaningVi": "Kỹ thuật tách giai đoạn biên dịch/cài gói khỏi giai đoạn chạy thật để loại bỏ công cụ thừa, giữ image nhẹ và an toàn."
      },
      {
        "term": "Docker Layer Caching",
        "meaningVi": "Cơ chế tái sử dụng lớp ảnh đã đóng gói trước đó nếu các tệp đầu vào (pyproject.toml, uv.lock) không thay đổi."
      },
      {
        "term": "Non-Root Container User",
        "meaningVi": "Nguyên tắc bảo mật chạy tiến trình ứng dụng bằng tài khoản quyền thấp (UID 10001) thay vì root để cô lập rủi ro hệ điều hành."
      },
      {
        "term": "/healthz vs /readyz",
        "meaningVi": "Hai điểm kiểm tra vận hành: /healthz báo tiến trình còn sống, /readyz kiểm tra kết nối SELECT 1 tới Neon DB sẵn sàng nhận tải."
      }
    ],
    "scrapedAt": "2026-12-08T07:10:00Z",
    "isCustom": false
  }
];
