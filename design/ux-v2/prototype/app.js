/* app.js — Prototype click được cho UX v2. Vanilla JS, dữ liệu thật từ data.js.
   Route: #/today | #/journey | #/library  + query: shift, tab, view, sheet=task:ID|checkin|reader:ID|week|budget|idea|bug|sync|reflect|add */
(function () {
  'use strict';
  const D = window.DBD_DATA;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- Nhãn (bản sao của code/ui-labels.ts) ---------------- */
  const MASTERY = [
    { s: 'Chưa học', h: 'Chưa bắt đầu' },
    { s: 'Hiểu ý', h: 'Đọc hiểu ý tưởng' },
    { s: 'Theo mẫu', h: 'Code được nhưng còn nhìn mẫu' },
    { s: 'Tự code', h: 'Tự gõ 100%, chạy đúng' },
    { s: 'Làm chủ', h: 'Qua Twist 15′ và giải thích được' },
  ];
  const CONF = { solid: 'Chắc tay', needs_review: 'Cần ôn', stuck: 'Đang kẹt' };
  const READ = { unread: 'Chưa đọc', skimmed: 'Lướt qua', digested: 'Đã nắm' };
  const PTAG = { P0: null, P1: 'Nên làm', P2: 'Thêm', P3: 'Tùy chọn' };
  const BUDGET = { busy_8_10: ['Bận', '8–10h'], standard_10_12: ['Chuẩn', '10–12h'], optimal_15_18: ['Dồi dào', '15–18h'] };
  const STAGE = { 'BOARD-01': 'Nền tảng Backend', 'BOARD-02': 'LLM & RAG', 'BOARD-03': 'Một Agent', 'BOARD-04': 'Đa Agent & MCP', 'BOARD-05': 'Đánh giá & Ra mắt' };
  const SHORT = {
    'B1-T01': 'Cài uv & làm sạch dữ liệu JSON', 'B1-T02': 'Mô hình Task bằng OOP Python', 'B1-T03': 'asyncio & gọi HTTP bất đồng bộ', 'B1-T04': 'API CRUD đầu tiên với FastAPI',
    'B1-T05': 'Tự viết SQL trên Postgres', 'B1-T06': 'SQLAlchemy async & Alembic', 'B1-T07': 'API Key & chuẩn hóa lỗi', 'B1-T08': 'Bộ pytest & qua Cổng 1',
    'B2-T01': 'Đếm token & client LLM', 'B2-T02': 'Prompt XML & đầu ra có cấu trúc', 'B2-T03': 'Tự code Tool Calling', 'B2-T04': 'Streaming SSE & cắt tỉa hội thoại',
    'B2-T05': 'Chia nhỏ tài liệu (Chunker)', 'B2-T06': 'pgvector & nạp tri thức', 'B2-T07': 'RAG lai có trích dẫn', 'B2-T08': 'Đo chất lượng RAG & qua Cổng 2',
    'B3-T01': 'Workflow hay Agent? Vẽ FSM', 'B3-T02': 'Tự code vòng lặp Agent', 'B3-T03': 'Agent biết lập kế hoạch', 'B3-T04': 'Chuyển sang LangGraph',
    'B3-T05': 'Bộ nhớ ngắn hạn trên Postgres', 'B3-T06': 'Bộ nhớ dài hạn & Reviewer', 'B3-T07': 'Duyệt tay hành động nhạy cảm', 'B3-T08': 'API v0.3 & qua Cổng 3',
    'B4-T01': 'Bảng đen chung cho đa Agent', 'B4-T02': 'Tự dựng MCP Server', 'B4-T03': 'Harness 1: luật & sandbox', 'B4-T04': 'Harness 2: hook & ngân sách',
    'B4-T05': 'Supervisor điều phối 5 Agent', 'B4-T06': 'Chạy song song & phục hồi', 'B4-T07': 'Ghép tất cả vào API v0.4', 'B4-T08': 'So sánh kiến trúc & ADR-004',
    'B5-T01': 'Test tất định tốn $0', 'B5-T02': 'Bộ dữ liệu vàng 36 ca', 'B5-T03': 'Chấm điểm bằng DeepEval', 'B5-T04': 'Theo dõi với Langfuse',
    'B5-T05': 'Gia cố bảo mật', 'B5-T06': 'Docker, CI & deploy', 'B5-T07': 'Demo, tài liệu & video', 'B5-T08': 'Phỏng vấn thử & ứng tuyển',
  };
  const short = (t) => SHORT[t.id] || t.title;
  const srcShort = (s) => s.title.split(' — ')[0];

  /* ---------------- Icon (nét lucide 1.75) ---------------- */
  const P = {
    left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
    timer: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>', lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', plus: '<path d="M5 12h14M12 5v14"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16V4a2 2 0 0 1 2-2h12"/>',
    home: '<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', map: '<path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3zM9 3v15M15 6v15"/>',
    lib: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    flag: '<path d="M4 22V4h13l-3 5 3 5H4"/>', undo: '<path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', skip: '<path d="m5 4 10 8-10 8zM19 5v14"/>',
  };
  const ic = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

  /* ---------------- State demo (localStorage) ---------------- */
  const KEY = 'dbd_proto_v2';
  const seed = () => ({
    theme: 'light', week: 1, budget: 'standard_10_12', breadcrumb: 'Viết tiếp test cho hàm dedupe_records()',
    tp: { 'B1-T01': { m: 2, conf: 'needs_review', ev: '', pit: '' } }, sp: { 'src-01': 'digested' },
    refl: {}, ideas: [{ id: 'i1', title: 'Thử Pydantic AI', at: 'M2' }], checks: { 'tech-01': false }, comp: {}, bugStart: null, bug: { err: '', guess: '', tried: '' }, sync: 'ok',
  });
  let S;
  try { S = Object.assign(seed(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = seed(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const m = (id) => (S.tp[id] && S.tp[id].m) || 0;
  const passed = (id) => m(id) >= 3;

  /* ---------------- Selectors (bản sao code/ui-selectors.ts) ---------------- */
  const PO = { P0: 0, P1: 1, P2: 2, P3: 3 };
  const deferrable = (p, mode) => (mode === 'busy_8_10' ? p !== 'P0' : mode === 'standard_10_12' ? p === 'P2' || p === 'P3' : p === 'P3');
  const weekTasks = (w = S.week) => {
    const all = D.TASKS.filter((t) => t.weekNumber === w).sort((a, b) => PO[a.priority] - PO[b.priority] || a.id.localeCompare(b.id));
    return { visible: all.filter((t) => !deferrable(t.priority, S.budget)), hidden: all.filter((t) => deferrable(t.priority, S.budget)) };
  };
  const nextTask = () => weekTasks().visible.find((t) => !passed(t.id)) || null;
  const weekOf = (w) => D.WEEKS.find((x) => x.weekNumber === w);
  const boardOf = (id) => D.BOARDS.find((b) => b.id === id);
  const taskById = (id) => D.TASKS.find((t) => t.id === id);
  const srcById = (id) => D.CURATED_SOURCES.find((s) => s.id === id);
  const autoShift = () => { const h = new Date().getHours(); return h >= 18 || h < 5 ? 'code' : 'read'; };

  /* ---------------- Router ---------------- */
  function route() {
    const [path, q] = (location.hash.slice(1) || '/today').split('?');
    return { view: path.replace('/', '') || 'today', q: Object.fromEntries(new URLSearchParams(q || '')) };
  }
  function go(patch) {
    const r = route(); const q = Object.assign({}, r.q, patch.q || {});
    Object.keys(q).forEach((k) => (q[k] === null || q[k] === undefined) && delete q[k]);
    const qs = new URLSearchParams(q).toString();
    location.hash = '/' + (patch.view || r.view) + (qs ? '?' + qs : '');
  }
  const openSheet = (v) => go({ q: { sheet: v } });
  const closeSheet = () => go({ q: { sheet: null } });

  /* ---------------- Atoms ---------------- */
  const mbar = (lv, mini = false) => `<span class="mbar ${lv >= 3 ? 'ok' : 'doing'} ${mini ? 'mini' : ''}">${[1, 2, 3, 4].map((i) => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</span>`;
  const masteryRow = (lv) => `<div class="mastery">${mbar(lv)}<span class="mlabel">${MASTERY[lv].s}</span></div>`;
  const ring = (lv) => `<span class="ring ${lv >= 3 ? 'ok' : lv > 0 ? 'doing' : ''}">${lv >= 3 ? ic('check') : ''}</span>`;
  const readRing = (st) => ring(st === 'digested' ? 3 : st === 'skimmed' ? 1 : 0);
  const acc = (title, body, { open = false, count = '' } = {}) => `<details class="acc" ${open ? 'open' : ''}><summary>${title}${count ? ` <span class="count">· ${count}</span>` : ''}${ic('down', 'sm')}</summary><div class="body">${body}</div></details>`;
  const taskRow = (t) => { const tag = PTAG[t.priority]; return `<button class="row" data-act="task" data-id="${t.id}">${ring(m(t.id))}<span class="rt">${esc(short(t))}</span>${tag ? `<span class="tag">${tag}</span>` : ''}${mbar(m(t.id), true)}</button>`; };

  /* ---------------- Shell ---------------- */
  function topbar(view) {
    const tabs = [['today', 'Hôm nay', 'home'], ['journey', 'Lộ trình', 'map'], ['library', 'Kho', 'lib']];
    const el = S.bugStart ? Math.floor((Date.now() - S.bugStart) / 1000) : 0;
    const timer = S.bugStart ? `<button class="timerpill ${el >= 2700 ? 'over' : ''}" data-act="sheet" data-v="bug">${ic('timer', 'sm')}${fmt(el)}</button>` : `<button class="iconbtn" data-act="sheet" data-v="bug" title="Gỡ bug 45′" aria-label="Gỡ bug 45 phút">${ic('timer')}</button>`;
    return `<header class="topbar"><div class="brand"><i>D</i><span>DreamBig</span></div>
      <nav class="navtabs">${tabs.map(([k, l]) => `<button class="navtab" data-act="nav" data-v="${k}" ${view === k ? 'aria-current="page"' : ''}>${l}</button>`).join('')}</nav>
      <div class="tools">
        <button class="iconbtn" data-act="sheet" data-v="idea" title="Cất ý tưởng" aria-label="Cất ý tưởng">${ic('bulb')}</button>
        ${timer}
        <button class="iconbtn" data-act="sheet" data-v="sync" title="Đồng bộ" aria-label="Đồng bộ">${ic('cloud')}<span class="dot ${S.sync === 'ok' ? '' : S.sync === 'err' ? 'err' : 'warn'}"></span></button>
        <button class="iconbtn" data-act="theme" title="Sáng/Tối" aria-label="Đổi sáng tối">${ic(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button>
      </div></header>
      <nav class="tabbar">${tabs.map(([k, l, i]) => `<button data-act="nav" data-v="${k}" ${view === k ? 'aria-current="page"' : ''}>${ic(i)}${l}</button>`).join('')}</nav>`;
  }
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  /* ---------------- Màn 1: HÔM NAY ---------------- */
  function today(q) {
    const w = weekOf(S.week); const b = boardOf(w.boardId); const shift = q.shift || autoShift();
    const { visible, hidden } = weekTasks(); const nt = nextTask();
    const done = visible.filter((t) => passed(t.id)).length;
    const head = `<section><div class="weekhead"><div class="weeknav">
        <button class="iconbtn" data-act="week" data-d="-1" aria-label="Tuần trước" ${S.week === 1 ? 'disabled' : ''}>${ic('left')}</button>
        <button class="label" data-act="sheet" data-v="week">Tuần ${S.week}<small>/ 24</small></button>
        <button class="iconbtn" data-act="week" data-d="1" aria-label="Tuần sau" ${S.week === 24 ? 'disabled' : ''}>${ic('right')}</button></div>
        <button class="chip" data-act="sheet" data-v="budget">Sức tuần: ${BUDGET[S.budget][0]} ${ic('down', 'sm')}</button></div>
      <div class="stage">Chặng ${b.number} · ${STAGE[b.id]} <span class="mono muted">${b.versionTarget}</span></div>
      <div class="weekdots">${visible.map((t) => `<span class="${passed(t.id) ? 'ok' : m(t.id) > 0 ? 'doing' : ''}"></span>`).join('')}<em>${done}/${visible.length} bài đạt</em></div></section>`;
    const resume = S.breadcrumb ? `<div class="resume">${ic('undo')}<span>Tiếp tục: <b>${esc(S.breadcrumb)}</b></span><button data-act="clearcrumb" aria-label="Ẩn">${ic('x', 'sm')}</button></div>` : '';
    let hero;
    if (!nt) {
      hero = `<section class="card hero"><div class="kicker">Tuần ${S.week}</div><h2>Xong tuần này rồi</h2><div class="meta"><span>${done}/${visible.length} bài đạt Tự code</span></div>
        <div class="actions"><button class="btn primary" data-act="sheet" data-v="reflect">${ic('flag')}Trả lời 3 câu</button><button class="btn secondary" data-act="week" data-d="1">Sang tuần sau</button></div></section>`;
    } else {
      const lv = m(nt.id); const unmet = nt.prerequisites.filter((p) => !passed(p));
      const srcs = nt.sourceIds.map(srcById).filter(Boolean); const nextSrc = srcs.find((s) => (S.sp[s.id] || 'unread') !== 'digested');
      const seg = `<div class="seg" role="group" aria-label="Ca học"><button data-act="shift" data-v="read" aria-pressed="${shift === 'read'}">${ic('book', 'sm')}Ban ngày · Đọc</button><button data-act="shift" data-v="code" aria-pressed="${shift === 'code'}">${ic('code', 'sm')}Tối nay · Code</button></div>`;
      const body = shift === 'read'
        ? `<div class="rows" style="margin-top:var(--s-4)">${srcs.map((s) => `<button class="row" data-act="sheet" data-v="reader:${s.id}">${readRing(S.sp[s.id])}<span class="rt">${esc(srcShort(s))}</span><span class="mono muted" style="font-size:var(--t-xs)">${s.estimatedReadMinutes}′</span>${ic('right', 'sm')}</button>`).join('')}</div>
           <div class="actions">${nextSrc ? `<button class="btn primary" data-act="sheet" data-v="reader:${nextSrc.id}">${ic('book')}<span class="ell">Đọc tiếp<span class="hide-m">: ${esc(srcShort(nextSrc))}</span></span></button>` : `<button class="btn primary" data-act="shift" data-v="code">Đã đọc đủ · Sang ca code</button>`}<button class="btn secondary" data-act="sheet" data-v="checkin">Xong buổi</button></div>`
        : `<div class="meta"><span>${nt.instructions.length} bước</span><span>1 bài tập</span><span>Twist 15′</span></div>
           <div class="actions"><button class="btn primary" data-act="sheet" data-v="task:${nt.id}">${ic('code')}Bắt đầu code</button><button class="btn secondary" data-act="sheet" data-v="checkin">Xong buổi</button></div>`;
      hero = `<section class="card hero" aria-label="Việc tiếp theo">${seg}<div class="kicker">Việc tiếp theo</div><h2>${esc(short(nt))}</h2>${masteryRow(lv)}
        ${unmet.length ? `<div class="warn">Nên xong trước: ${unmet.map((id) => esc(short(taskById(id)))).join(', ')}</div>` : ''}${body}
        <div style="margin-top:var(--s-4)"><button class="link" data-act="sheet" data-v="task:${nt.id}">Xem chi tiết bài</button></div></section>`;
    }
    const day = new Date().getDay(); const ans = (S.refl[S.week] || []).filter((a) => a && a.trim()).length;
    const showRefl = (q.weekend === '1' || day === 0 || day === 6 || !nt) && ans < 3 && nt;
    const refl = showRefl ? `<section class="card reflect">${ic('flag')}<div class="t"><b>Phản biện cuối tuần</b><span class="muted">3 câu · 10 phút · không nhìn tài liệu</span></div><button class="btn secondary" data-act="sheet" data-v="reflect">Trả lời</button></section>` : '';
    const list = `<section><div class="sect-title"><h3>Cả tuần</h3><span class="muted" style="font-size:var(--t-xs)">${BUDGET[S.budget][1]}</span></div>
      <div class="rows">${visible.map(taskRow).join('')}${hidden.length ? (q.showhidden === '1' ? hidden.map(taskRow).join('') : `<button class="ghostrow" data-act="showhidden">+ ${hidden.length} bài phụ đang ẩn (tuần ${BUDGET[S.budget][0].toLowerCase()})</button>`) : ''}</div></section>`;
    const goal = `<section>${acc('Mục tiêu tuần', `<p style="margin-top:0">${esc(w.objective)}</p><b>Nộp cuối tuần</b><ul>${w.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>`)}</section>`;
    return `<main class="page focus stack">${head}${resume}${hero}${refl}${list}${goal}</main>`;
  }

  /* ---------------- Màn 2: LỘ TRÌNH ---------------- */
  function journey(q) {
    const total = D.TASKS.length; const ok = D.TASKS.filter((t) => passed(t.id)).length; const view = q.view || 'list';
    const gatesOk = D.BOARDS.filter((b) => D.TASKS.filter((t) => t.boardId === b.id).every((t) => passed(t.id))).length;
    const curBoard = weekOf(S.week).boardId;
    const top = `<div class="weekhead"><h1 class="h-lg">Lộ trình</h1><div class="seg"><button data-act="jview" data-v="list" aria-pressed="${view === 'list'}">Danh sách</button><button data-act="jview" data-v="graph" aria-pressed="${view === 'graph'}">Sơ đồ</button></div></div>
      <div class="overall"><div class="pbar"><i style="width:${(ok / total) * 100}%"></i></div><span class="mono muted" style="font-size:var(--t-xs)">${ok}/${total} bài · ${gatesOk}/5 cổng</span></div>`;
    if (view === 'graph') {
      const b = boardOf(curBoard); const ts = D.TASKS.filter((t) => t.boardId === b.id).sort((x, y) => x.weekNumber - y.weekNumber);
      return `<main class="page wide stack">${top}<p class="muted" style="margin:0">Mẫu node mới cho React Flow — chỉ tên ngắn + thanh bậc. Bấm node mở chi tiết.</p>
        <div class="graph">${ts.map((t) => `<button class="gnode ${nextTask() && nextTask().id === t.id ? 'cur' : ''}" data-act="task" data-id="${t.id}"><b>${esc(short(t))}</b>${mbar(m(t.id), true)}</button>`).join('')}<div class="gnode gatenode">${ic('lock', 'sm')}Cổng ${b.number}</div></div></main>`;
    }
    const stages = D.BOARDS.map((b) => {
      const ts = D.TASKS.filter((t) => t.boardId === b.id).sort((x, y) => x.weekNumber - y.weekNumber || x.id.localeCompare(y.id));
      const n = ts.filter((t) => passed(t.id)).length; const done = n === ts.length; const cur = b.id === curBoard;
      const weeks = [...new Set(ts.map((t) => t.weekNumber))];
      const body = weeks.map((wn) => `<div class="wk">Tuần ${wn}</div><div class="rows">${ts.filter((t) => t.weekNumber === wn).map(taskRow).join('')}</div>`).join('')
        + `<details><summary class="gate" style="list-style:none;cursor:pointer">${ic(done ? 'unlock' : 'lock', 'sm')}Cổng ${b.number} · ${b.gateCriteria.length} tiêu chí</summary><ol class="body" style="margin:var(--s-3) 0 0 64px;color:var(--fg-2)">${b.gateCriteria.map((c) => `<li>${esc(c)}</li>`).join('')}</ol></details>`;
      return `<details class="acc stage-acc" ${cur ? 'open' : ''}><summary><span class="snum ${done ? 'done' : cur ? 'cur' : ''}">${done ? ic('check', 'sm') : b.number}</span><span class="stxt"><b>${STAGE[b.id]}</b><small class="mono">${b.versionTarget} · Tuần ${b.startWeek}–${b.endWeek} · ${n}/${ts.length}</small></span>${ic('down', 'sm')}</summary><div class="body">${body}</div></details>`;
    }).join('');
    return `<main class="page wide stack">${top}<section>${stages}</section></main>`;
  }

  /* ---------------- Màn 3: KHO ---------------- */
  function library(q) {
    const tab = q.tab || 'sources';
    const seg = `<div class="seg">${[['sources', 'Tài liệu'], ['skills', 'Năng lực'], ['jobs', 'Xin việc']].map(([k, l]) => `<button data-act="libtab" data-v="${k}" aria-pressed="${tab === k}">${l}</button>`).join('')}</div>`;
    let body = '';
    if (tab === 'sources') {
      const term = (q.s || '').toLowerCase(); const st = q.st || 'all';
      const list = D.CURATED_SOURCES.filter((s) => (!term || s.title.toLowerCase().includes(term)) && (st === 'all' || (S.sp[s.id] || 'unread') === st));
      body = `<div class="lib-top"><label class="search">${ic('search')}<input class="field" id="q" placeholder="Tìm tài liệu" value="${esc(q.s || '')}"></label><button class="btn primary" data-act="sheet" data-v="add">${ic('plus')}Thêm</button></div>
        <div class="chips">${[['all', 'Tất cả'], ['unread', 'Chưa đọc'], ['skimmed', 'Lướt qua'], ['digested', 'Đã nắm']].map(([k, l]) => `<button class="chip" data-act="libst" data-v="${k}" aria-pressed="${st === k}">${l}</button>`).join('')}</div>
        <div class="rows">${list.map((s) => `<button class="row" data-act="sheet" data-v="reader:${s.id}">${readRing(S.sp[s.id])}<span class="rt">${esc(srcShort(s))}<small>${esc(s.provider)} · Chặng ${boardOf(s.boardId).number}</small></span><span class="mono muted" style="font-size:var(--t-xs)">${s.estimatedReadMinutes}′</span></button>`).join('') || '<p class="muted">Không có tài liệu khớp.</p>'}</div>`;
    } else if (tab === 'skills') {
      body = `<div>${D.COMPETENCIES.map((c) => { const lv = S.comp[c.id] ?? c.baselineLevel; return `<div class="skill"><span>${esc(c.name.split(' (')[0])}</span><span class="sbar"><i style="width:${(lv / 4) * 100}%"></i><u style="left:${(c.targetLevel / 4) * 100}%"></u></span><span class="mono muted" style="font-size:var(--t-xs);text-align:right">${lv}/${c.targetLevel}</span></div>`; }).join('')}</div><p class="muted" style="font-size:var(--t-xs)">Vạch đen = mục tiêu. Điểm tự tăng khi bài liên quan đạt Tự code.</p>`;
    } else {
      const items = D.READINESS_ITEMS; const n = items.filter((i) => S.checks[i.id]).length;
      const grp = (cat, title) => `<h3 class="h-md" style="margin:var(--s-5) 0 var(--s-2)">${title}</h3>${items.filter((i) => i.category === cat).map((i) => `<button class="check" data-act="check" data-id="${i.id}"><span class="box ${S.checks[i.id] ? 'on' : ''}">${S.checks[i.id] ? ic('check') : ''}</span>${esc(i.label)}</button>`).join('')}`;
      body = `<div class="overall"><div class="pbar"><i style="width:${(n / items.length) * 100}%"></i></div><span class="mono muted" style="font-size:var(--t-xs)">${n}/${items.length}</span></div>${grp('technical', 'Kỹ thuật')}${grp('portfolio', 'Hồ sơ')}`;
    }
    return `<main class="page wide stack"><div class="weekhead"><h1 class="h-lg">Kho</h1>${seg}</div>${body}</main>`;
  }

  /* ---------------- Sheets ---------------- */
  const head = (title, extra = '') => `<div class="sh-head"><h2>${title}</h2>${extra}<button class="iconbtn" data-act="close" aria-label="Đóng">${ic('x')}</button></div>`;
  function sheet(v, q) {
    const [kind, id] = v.split(':');
    if (kind === 'task') {
      const t = taskById(id); const shift = q.shift || autoShift();
      const srcs = t.sourceIds.map(srcById).filter(Boolean);
      return `<div class="sheet drawer" role="dialog" aria-label="Chi tiết bài">${head(`<span class="mono muted" style="font-size:var(--t-xs);font-weight:400">${t.id}</span>`)}
        <div class="sh-body"><h2 class="h-lg">${esc(short(t))}</h2><p class="muted" style="font-size:var(--t-xs);margin:var(--s-1) 0 0">${esc(t.title)}</p>${masteryRow(m(t.id))}<div style="margin-top:var(--s-5)">
        ${acc('Mục tiêu', esc(t.learningObjective), { open: shift === 'read' })}
        ${acc('Các bước', `<ol>${t.instructions.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>`, { open: shift === 'code', count: t.instructions.length })}
        ${acc('Bài tập', esc(t.practicalExercise))}
        ${acc('Twist 15′', esc(t.twistChallenge))}
        ${acc('Đạt khi', `<ul>${t.acceptanceCriteria.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`, { count: t.acceptanceCriteria.length })}
        ${acc('Tài liệu', `<div class="rows">${srcs.map((s) => `<button class="row" data-act="sheet" data-v="reader:${s.id}">${readRing(S.sp[s.id])}<span class="rt">${esc(srcShort(s))}</span><span class="mono muted">${s.estimatedReadMinutes}′</span></button>`).join('')}</div>`, { count: srcs.length })}
        </div></div><div class="sh-foot"><button class="btn primary block" data-act="sheet" data-v="checkin:${t.id}">Chốt kết quả</button></div></div>`;
    }
    if (kind === 'checkin') {
      const t = id ? taskById(id) : nextTask() || weekTasks().visible[0]; const cur = S.tp[t.id] || { m: 0, conf: 'unstarted', ev: '', pit: '' };
      const pick = q.lv !== undefined ? +q.lv : cur.m; const conf = q.cf || cur.conf;
      return `<div class="sheet modal" role="dialog" aria-label="Chốt buổi">${head(`Chốt buổi · ${esc(short(t))}`)}<div class="sh-body gap5">
        <div><p class="q"><span>1</span>Mình đang ở bậc nào?</p><div class="levels" role="radiogroup">${[1, 2, 3, 4].map((i) => `<button class="level" role="radio" aria-checked="${pick === i}" data-act="lv" data-v="${i}">${mbar(i)}<span><b>${MASTERY[i].s}</b><small>${MASTERY[i].h}</small></span></button>`).join('')}</div></div>
        <div><p class="q"><span>2</span>Cảm giác?</p><div class="chips">${Object.entries(CONF).map(([k, l]) => `<button class="chip" data-act="cf" data-v="${k}" aria-pressed="${conf === k}">${l}</button>`).join('')}</div></div>
        <div><p class="q"><span>3</span>Mai bắt đầu từ…</p><input class="field" id="crumb" placeholder="1 câu, vd: viết tiếp test cho hàm X" value="${esc(S.breadcrumb)}"></div>
        ${acc('Thêm bằng chứng <span class="count">· tùy chọn</span>', `<div class="gap3"><input class="field" id="ev" placeholder="Link commit / kết quả pytest" value="${esc(cur.ev)}"><input class="field" id="pit" placeholder="1 lỗi sai vừa gặp" value="${esc(cur.pit)}"></div>`)}
        </div><div class="sh-foot"><button class="btn primary block" data-act="savecheckin" data-id="${t.id}" data-lv="${pick}" data-cf="${conf}">Lưu</button></div></div>`;
    }
    if (kind === 'reader') {
      const s = srcById(id); const st = S.sp[s.id] || 'unread'; const tab = q.rt || 'guide';
      const stSeg = `<div class="seg">${Object.entries(READ).map(([k, l]) => `<button data-act="read" data-id="${s.id}" data-v="${k}" aria-pressed="${st === k}">${l}</button>`).join('')}</div>`;
      return `<div class="sheet full" role="dialog" aria-label="Đọc tài liệu"><div class="sh-head"><button class="iconbtn" data-act="close" aria-label="Quay lại">${ic('left')}</button><h2>${esc(srcShort(s))} <span class="mono muted" style="font-weight:400;font-size:var(--t-xs)">${s.estimatedReadMinutes}′</span></h2>${stSeg}</div>
        <div class="rtabs"><div class="seg"><button data-act="rtab" data-v="guide" aria-pressed="${tab === 'guide'}">Hướng dẫn</button><button data-act="rtab" data-v="doc" aria-pressed="${tab === 'doc'}">Bài gốc</button></div></div>
        <div class="reader" data-tab="${tab}"><aside class="guide gap3">
          <div class="gcard"><div class="l">${ic('eye', 'sm')}Đọc</div>${esc(s.guidedPointerVi)}</div>
          <div class="gcard skip"><div class="l">${ic('skip', 'sm')}Bỏ qua</div>${esc(s.skipNoteVi)}</div>
          <div>${acc('Ý chính', `<ol>${s.coreTakeawaysVi.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`, { open: true, count: s.coreTakeawaysVi.length })}
          ${acc('Từ điển', s.glossary.map((g) => `<p style="margin:0 0 var(--s-2)"><b class="mono" style="color:var(--fg)">${esc(g.term)}</b> — ${esc(g.meaningVi)}</p>`).join(''), { count: s.glossary.length })}
          ${acc('Ghi chú của mình', `<textarea class="field" placeholder="Ghi ngắn…"></textarea>`)}</div>
          <div class="gap3"><div class="mobile-only"></div><button class="btn primary block" data-act="read" data-id="${s.id}" data-v="digested">${ic('check')}Đã nắm</button></div>
        </aside><article class="doc"><div class="prose">${md(s.scrapedMarkdown)}</div></article></div></div>`;
    }
    if (kind === 'week') {
      return `<div class="sheet modal" role="dialog">${head('Chọn tuần')}<div class="sh-body gap5">${D.BOARDS.map((b) => `<div><p class="q" style="margin-bottom:var(--s-2)">Chặng ${b.number} · ${STAGE[b.id]}</p><div class="wgrid">${D.WEEKS.filter((w) => w.boardId === b.id).map((w) => { const ts = D.TASKS.filter((t) => t.weekNumber === w.weekNumber); const all = ts.length && ts.every((t) => passed(t.id)); const some = ts.some((t) => m(t.id) > 0); return `<button class="wcell ${all ? 'ok' : some ? 'doing' : ''} ${w.weekNumber === S.week ? 'cur' : ''}" data-act="setweek" data-v="${w.weekNumber}">${w.weekNumber}</button>`; }).join('')}</div></div>`).join('')}</div></div>`;
    }
    if (kind === 'budget') {
      return `<div class="sheet modal" role="dialog">${head('Sức tuần này')}<div class="sh-body"><div class="levels">${Object.entries(BUDGET).map(([k, [l, h]]) => `<button class="level" role="radio" aria-checked="${S.budget === k}" data-act="budget" data-v="${k}"><span><b>${l} <span class="mono muted" style="font-weight:400">${h}</span></b><small>${k === 'busy_8_10' ? 'Chỉ giữ bài bắt buộc' : k === 'standard_10_12' ? 'Bắt buộc + nên làm' : 'Làm hết, kể cả bài thêm'}</small></span></button>`).join('')}</div></div></div>`;
    }
    if (kind === 'idea') {
      return `<div class="sheet pop" role="dialog">${head('Cất ý tưởng')}<div class="sh-body gap3"><input class="field" id="idea" placeholder="Tool / ý tưởng mới thấy…" autofocus><button class="btn primary block" data-act="addidea">Cất · quay lại học</button>
        ${S.ideas.length ? acc('Đã cất', S.ideas.map((i) => `<div class="row" style="min-height:40px"><span class="rt">${esc(i.title)}</span><span class="tag">mở ở ${i.at}</span><button class="iconbtn" data-act="rmidea" data-id="${i.id}" aria-label="Xóa">${ic('x', 'sm')}</button></div>`).join(''), { count: S.ideas.length }) : ''}</div></div>`;
    }
    if (kind === 'bug') {
      const el = S.bugStart ? Math.floor((Date.now() - S.bugStart) / 1000) : 0; const over = el >= 2700 || q.over === '1';
      if (!S.bugStart && q.over !== '1') return `<div class="sheet pop" role="dialog">${head('Gỡ bug 45′')}<div class="sh-body"><div class="bigtime">45:00</div><button class="btn primary block" data-act="bugstart">Bắt đầu tự gỡ</button><p class="muted" style="font-size:var(--t-xs);text-align:center">Quá 45′ mới hỏi Mentor — chỉ xin hướng, không xin code.</p></div></div>`;
      if (!over) return `<div class="sheet pop" role="dialog">${head('Gỡ bug 45′')}<div class="sh-body"><div class="bigtime">${fmt(2700 - el)}</div><button class="btn secondary block" data-act="bugstop">Gỡ xong · Dừng</button></div></div>`;
      return `<div class="sheet pop" role="dialog">${head('Hết 45′ · Hỏi Mentor')}<div class="sh-body gap3"><input class="field" id="b1" placeholder="Lỗi gì?" value="${esc(S.bug.err)}"><input class="field" id="b2" placeholder="Mình đoán do…" value="${esc(S.bug.guess)}"><input class="field" id="b3" placeholder="Đã thử…" value="${esc(S.bug.tried)}"><button class="btn primary block" data-act="bugcopy">${ic('copy')}Sao chép gói hỏi</button><button class="link" data-act="bugstop">Dừng đồng hồ</button></div></div>`;
    }
    if (kind === 'sync') {
      return `<div class="sheet pop" role="dialog">${head('Đồng bộ')}<div class="sh-body gap3"><div class="row" style="border:0">${ring(S.sync === 'ok' ? 3 : 1)}<span class="rt">${S.sync === 'ok' ? 'Đã đồng bộ' : 'Có thay đổi chưa đẩy'}<small>Laptop ↔ PC nhà ↔ Mentor</small></span></div>
        <button class="btn primary block" data-act="syncnow">${ic('cloud')}Đồng bộ ngay</button>
        <div>${acc('Cài đặt GitHub', `<div class="gap3"><input class="field" placeholder="owner/repo" value="CnqC/dream-big-dream"><input class="field" type="password" placeholder="Token (chỉ lưu máy này)"><label class="chips"><input type="checkbox" checked> Tự đồng bộ</label></div>`)}
        ${acc('Sao lưu file', `<div class="actions" style="margin:0"><button class="btn secondary">Xuất JSON</button><button class="btn secondary">Nhập JSON</button></div>`)}</div></div></div>`;
    }
    if (kind === 'reflect') {
      const w = weekOf(S.week); const step = +(q.step || 0); const ans = S.refl[S.week] || [];
      return `<div class="sheet modal" role="dialog">${head(`Phản biện tuần ${S.week} · ${step + 1}/3`)}<div class="sh-body gap3"><p class="h-md" style="margin:0">${esc(w.reviewQuestions[step])}</p><textarea class="field" id="ans" placeholder="Trả lời ngắn, không mở tài liệu">${esc(ans[step] || '')}</textarea></div>
        <div class="sh-foot"><button class="btn primary block" data-act="reflnext" data-step="${step}">${step < 2 ? 'Câu tiếp' : 'Xong'}</button></div></div>`;
    }
    if (kind === 'add') {
      const t = q.at || 'url';
      return `<div class="sheet modal" role="dialog">${head('Thêm tài liệu')}<div class="sh-body gap3"><div class="seg"><button data-act="addtab" data-v="url" aria-pressed="${t === 'url'}">Dán link</button><button data-act="addtab" data-v="note" aria-pressed="${t === 'note'}">Tự ghi chú</button></div>
        ${t === 'url' ? `<input class="field" placeholder="https://…"><p class="muted" style="font-size:var(--t-xs);margin:0">Máy chủ GitHub tự cào thành Markdown (~1 phút). Máy bạn không tốn RAM.</p>` : `<input class="field" placeholder="Tiêu đề"><textarea class="field" placeholder="Nội dung Markdown"></textarea>`}</div>
        <div class="sh-foot"><button class="btn primary block" data-act="close">${t === 'url' ? 'Cào ngay' : 'Lưu'}</button></div></div>`;
    }
    return '';
  }

  /* ---------------- Markdown tối giản (chỉ cho prototype) ---------------- */
  function md(src) {
    const out = []; const lines = String(src || '').split('\n'); let i = 0;
    const inl = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    while (i < lines.length) {
      const l = lines[i];
      if (l.startsWith('```')) { const buf = []; i++; while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]); i++; out.push(`<pre><button data-act="copy">Sao chép</button><code>${esc(buf.join('\n'))}</code></pre>`); continue; }
      const h = /^(#{1,6})\s+(.*)/.exec(l); if (h) { const n = Math.min(4, h[1].length + 1); out.push(`<h${n}>${inl(h[2])}</h${n}>`); i++; continue; }
      if (l.startsWith('>')) { out.push(`<blockquote>${inl(l.replace(/^>\s?/, ''))}</blockquote>`); i++; continue; }
      if (/^\s*[-*]\s/.test(l)) { const buf = []; while (i < lines.length && /^\s*[-*]\s/.test(lines[i])) buf.push(`<li>${inl(lines[i++].replace(/^\s*[-*]\s/, ''))}</li>`); out.push(`<ul>${buf.join('')}</ul>`); continue; }
      if (l.trim() && l.trim() !== '---') out.push(`<p>${inl(l)}</p>`);
      i++;
    }
    return out.join('');
  }

  /* ---------------- Render & events ---------------- */
  function render() {
    const { view, q } = route();
    document.documentElement.dataset.theme = q.theme || S.theme;
    const page = view === 'journey' ? journey(q) : view === 'library' ? library(q) : today(q);
    $('#app').innerHTML = topbar(view) + page;
    $('#layer').innerHTML = q.sheet ? `<div class="scrim" data-act="close"></div>${sheet(q.sheet, q)}` : '';
    document.body.style.overflow = q.sheet ? 'hidden' : '';
  }
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 1800); }
  const val = (id) => (document.getElementById(id) || {}).value || '';

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act; const v = el.dataset.v; const id = el.dataset.id; const { q } = route();
    const A = {
      nav: () => go({ view: v, q: { sheet: null, tab: null, view: null } }),
      sheet: () => openSheet(v), close: () => closeSheet(), task: () => openSheet('task:' + id),
      theme: () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); render(); },
      week: () => { S.week = Math.min(24, Math.max(1, S.week + +el.dataset.d)); save(); go({ view: 'today', q: { sheet: null } }); render(); },
      setweek: () => { S.week = +v; save(); go({ view: 'today', q: { sheet: null } }); },
      shift: () => go({ q: { shift: v } }), showhidden: () => go({ q: { showhidden: '1' } }),
      clearcrumb: () => { S.breadcrumb = ''; save(); render(); },
      budget: () => { S.budget = v; save(); closeSheet(); toast('Đã đổi sức tuần: ' + BUDGET[v][0]); },
      lv: () => go({ q: { lv: v } }), cf: () => go({ q: { cf: v } }),
      savecheckin: () => {
        const lv = +el.dataset.lv; if (!lv) { toast('Chọn bậc trước đã'); return; }
        S.tp[id] = { m: lv, conf: el.dataset.cf, ev: val('ev'), pit: val('pit') }; S.breadcrumb = val('crumb'); S.sync = 'pending'; save();
        go({ q: { sheet: null, lv: null, cf: null } }); toast(lv >= 3 ? 'Đạt bài! Mai gặp lại' : 'Đã lưu · Mai gặp lại');
      },
      read: () => { S.sp[id] = v; save(); render(); toast(READ[v]); },
      rtab: () => go({ q: { rt: v } }), jview: () => go({ q: { view: v } }), libtab: () => go({ q: { tab: v } }), libst: () => go({ q: { st: v } }),
      check: () => { S.checks[id] = !S.checks[id]; save(); render(); },
      addidea: () => { const t = val('idea').trim(); if (!t) return; S.ideas.unshift({ id: 'i' + Date.now(), title: t, at: 'M' + boardOf(weekOf(S.week).boardId).number }); save(); closeSheet(); toast('Đã cất · quay lại học'); },
      rmidea: () => { S.ideas = S.ideas.filter((i) => i.id !== id); save(); render(); },
      bugstart: () => { S.bugStart = Date.now(); save(); closeSheet(); },
      bugstop: () => { S.bugStart = null; save(); go({ q: { sheet: null, over: null } }); },
      bugcopy: () => { S.bug = { err: val('b1'), guess: val('b2'), tried: val('b3') }; save(); navigator.clipboard?.writeText(`Lỗi: ${S.bug.err}\nMình đoán: ${S.bug.guess}\nĐã thử: ${S.bug.tried}\n(Chỉ gợi ý hướng, không viết code giúp)`); toast('Đã sao chép gói hỏi Mentor'); },
      syncnow: () => { S.sync = 'ok'; save(); render(); toast('Đã đồng bộ'); },
      reflnext: () => { const st = +el.dataset.step; const arr = S.refl[S.week] || ['', '', '']; arr[st] = val('ans'); S.refl[S.week] = arr; save(); if (st < 2) go({ q: { step: String(st + 1) } }); else { go({ q: { sheet: null, step: null } }); toast('Xong phản biện tuần'); } },
      addtab: () => go({ q: { at: v } }),
      copy: () => { navigator.clipboard?.writeText(el.nextElementSibling.textContent); toast('Đã sao chép'); },
    };
    if (A[a]) { e.preventDefault(); A[a](); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && route().q.sheet) closeSheet(); if (e.key === 'Enter' && e.target.id === 'q') go({ q: { s: e.target.value } }); });
  window.addEventListener('hashchange', render);
  setInterval(() => {
    if (!S.bugStart) return;
    const el = Math.floor((Date.now() - S.bugStart) / 1000);
    const p = document.querySelector('.timerpill'); if (p) { p.lastChild.textContent = fmt(el); p.classList.toggle('over', el >= 2700); }
    const b = document.querySelector('.bigtime'); if (b) b.textContent = fmt(Math.max(0, 2700 - el));
  }, 1000);
  render();
})();
