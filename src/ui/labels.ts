/**
 * ui-labels.ts — TỪ ĐIỂN NHÃN GIAO DIỆN (copy chuẩn, dùng nguyên văn).
 * Đích: src/ui/labels.ts. Không sửa schema/data gốc — mọi chữ hiển thị đi qua file này.
 * Quy tắc: nhãn ≤ 3 từ, không hiện mã kỹ thuật (L0..L4, P0..P3, BOARD-0x) ra UI.
 */
import type {
  BoardId,
  ConfidenceTag,
  MasteryLevel,
  SourceReadStatus,
  TaskPriority,
  WeeklyBudgetMode,
} from '../schemas/learning.schema';

/* ---------- Thang làm chủ (thay L0..L4) ---------- */
export interface MasteryLabel {
  short: string; // hiện trên thẻ, bản đồ
  hint: string; // chỉ hiện trong sheet "Chốt buổi"
  passed: boolean; // true = đạt chuẩn qua bài
}
export const MASTERY: Record<MasteryLevel, MasteryLabel> = {
  0: { short: 'Chưa học', hint: 'Chưa bắt đầu', passed: false },
  1: { short: 'Hiểu ý', hint: 'Đọc hiểu ý tưởng', passed: false },
  2: { short: 'Theo mẫu', hint: 'Code được nhưng còn nhìn mẫu', passed: false },
  3: { short: 'Tự code', hint: 'Tự gõ 100%, chạy đúng', passed: true },
  4: { short: 'Làm chủ', hint: 'Qua Twist 15′ và giải thích được', passed: true },
};

/* ---------- Cảm giác (confidence) ---------- */
export const CONFIDENCE: Record<ConfidenceTag, string> = {
  unstarted: '—',
  solid: 'Chắc tay',
  needs_review: 'Cần ôn',
  stuck: 'Đang kẹt',
};

/* ---------- Trạng thái đọc ---------- */
export const READ_STATUS: Record<SourceReadStatus, string> = {
  unread: 'Chưa đọc',
  skimmed: 'Lướt qua',
  digested: 'Đã nắm',
};

/* ---------- Ưu tiên: chỉ hiện tag khi KHÁC P0 ---------- */
export const PRIORITY_TAG: Record<TaskPriority, string | null> = {
  P0: null,
  P1: 'Nên làm',
  P2: 'Thêm',
  P3: 'Tùy chọn',
};

/* ---------- Sức tuần ---------- */
export const BUDGET: Record<WeeklyBudgetMode, { short: string; hours: string }> = {
  busy_8_10: { short: 'Bận', hours: '8–10h' },
  standard_10_12: { short: 'Chuẩn', hours: '10–12h' },
  optimal_15_18: { short: 'Dồi dào', hours: '15–18h' },
};

/* ---------- Chặng (thay BOARD-0x) ---------- */
export const STAGE: Record<BoardId, { n: number; name: string }> = {
  'BOARD-01': { n: 1, name: 'Nền tảng Backend' },
  'BOARD-02': { n: 2, name: 'LLM & RAG' },
  'BOARD-03': { n: 3, name: 'Một Agent' },
  'BOARD-04': { n: 4, name: 'Đa Agent & MCP' },
  'BOARD-05': { n: 5, name: 'Đánh giá & Ra mắt' },
};

/* ---------- Tên bài ngắn (≤ 34 ký tự). Tên đầy đủ vẫn hiện trong Task sheet ---------- */
export const SHORT_TITLE: Record<string, string> = {
  'B1-T01': 'Cài uv & làm sạch dữ liệu JSON',
  'B1-T02': 'Mô hình Task bằng OOP Python',
  'B1-T03': 'asyncio & gọi HTTP bất đồng bộ',
  'B1-T04': 'API CRUD đầu tiên với FastAPI',
  'B1-T05': 'Tự viết SQL trên Postgres',
  'B1-T06': 'SQLAlchemy async & Alembic',
  'B1-T07': 'API Key & chuẩn hóa lỗi',
  'B1-T08': 'Bộ pytest & qua Cổng 1',
  'B2-T01': 'Đếm token & client LLM',
  'B2-T02': 'Prompt XML & đầu ra có cấu trúc',
  'B2-T03': 'Tự code Tool Calling',
  'B2-T04': 'Streaming SSE & cắt tỉa hội thoại',
  'B2-T05': 'Chia nhỏ tài liệu (Chunker)',
  'B2-T06': 'pgvector & nạp tri thức',
  'B2-T07': 'RAG lai có trích dẫn',
  'B2-T08': 'Đo chất lượng RAG & qua Cổng 2',
  'B3-T01': 'Workflow hay Agent? Vẽ FSM',
  'B3-T02': 'Tự code vòng lặp Agent',
  'B3-T03': 'Agent biết lập kế hoạch',
  'B3-T04': 'Chuyển sang LangGraph',
  'B3-T05': 'Bộ nhớ ngắn hạn trên Postgres',
  'B3-T06': 'Bộ nhớ dài hạn & Reviewer',
  'B3-T07': 'Duyệt tay hành động nhạy cảm',
  'B3-T08': 'API v0.3 & qua Cổng 3',
  'B4-T01': 'Bảng đen chung cho đa Agent',
  'B4-T02': 'Tự dựng MCP Server',
  'B4-T03': 'Harness 1: luật & sandbox',
  'B4-T04': 'Harness 2: hook & ngân sách',
  'B4-T05': 'Supervisor điều phối 5 Agent',
  'B4-T06': 'Chạy song song & phục hồi',
  'B4-T07': 'Ghép tất cả vào API v0.4',
  'B4-T08': 'So sánh kiến trúc & ADR-004',
  'B5-T01': 'Test tất định tốn $0',
  'B5-T02': 'Bộ dữ liệu vàng 36 ca',
  'B5-T03': 'Chấm điểm bằng DeepEval',
  'B5-T04': 'Theo dõi với Langfuse',
  'B5-T05': 'Gia cố bảo mật',
  'B5-T06': 'Docker, CI & deploy',
  'B5-T07': 'Demo, tài liệu & video',
  'B5-T08': 'Phỏng vấn thử & ứng tuyển',
};

/** Fallback cho bài mới chưa có tên ngắn: cắt trước "(" / " & " / " bằng " rồi giới hạn 34 ký tự. */
export function shortTitle(taskId: string, fullTitle: string): string {
  const mapped = SHORT_TITLE[taskId];
  if (mapped) return mapped;
  const cut = fullTitle.split(/\s\(|\s&\s|\sbằng\s|\svới\s/)[0] ?? fullTitle;
  return cut.length > 34 ? `${cut.slice(0, 33).trimEnd()}…` : cut;
}

/** Tên nguồn ngắn: bỏ phần sau " — " (vd "Astral uv — Working on…" → "Astral uv"). */
export function shortSourceTitle(title: string): string {
  const head = title.split(' — ')[0] ?? title;
  return head.length > 40 ? `${head.slice(0, 39).trimEnd()}…` : head;
}

/* ---------- Nhãn khung chung ---------- */
export const NAV = { today: 'Hôm nay', journey: 'Lộ trình', library: 'Kho' } as const;
export const SHIFT = { read: 'Ban ngày · Đọc', code: 'Tối nay · Code' } as const;
export const CTA = {
  readNext: 'Đọc tiếp',
  startCode: 'Bắt đầu code',
  finishSession: 'Xong buổi',
  save: 'Lưu',
  nextWeek: 'Sang tuần sau',
  reflect: 'Trả lời 3 câu',
} as const;
