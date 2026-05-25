import { PRIORITY_LABEL, ReviewRow } from "../channels/types";

interface HtmlRow {
  priority: string;
  product_name: string;
  rating: number;
  review: string;
  reply: string;
  product_no: string;
  order_no: string;
  buyer_id: string;
  received_at: string;
}

const PRIORITY_ORDER: Record<string, number> = { urgent: 0, normal: 1, thanks: 2 };

export function buildHtmlHelper(rows: ReviewRow[], title = "답글요정 — 답글 복사 도우미"): string {
  const data: HtmlRow[] = rows
    .filter((r) => r.generatedReply && !r.generatedReply.startsWith("[생성 실패]"))
    .slice()
    .sort((a, b) => (PRIORITY_ORDER[a.priority ?? "thanks"] ?? 9) - (PRIORITY_ORDER[b.priority ?? "thanks"] ?? 9))
    .map((r) => ({
      priority: r.priority ? PRIORITY_LABEL[r.priority] : "",
      product_name: r.productName,
      rating: r.rating,
      review: r.reviewText,
      reply: r.generatedReply ?? "",
      product_no: r.productNo,
      order_no: r.orderNo,
      buyer_id: r.buyerId,
      received_at: r.receivedAt,
    }));
  const dataJson = JSON.stringify(data);

  return HTML_TEMPLATE.replace("__TITLE__", escapeHtml(title)).replace("__DATA__", dataJson);
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export function downloadBlob(content: string, filename: string, mime = "text/html;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 0);
}

const HTML_TEMPLATE = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>__TITLE__</title>
<style>
* { box-sizing: border-box; }
body { font-family: 'Pretendard', -apple-system, 'Malgun Gothic', sans-serif; background: #faf7ff; margin: 0; padding: 24px; color: #222; }
.wrap { max-width: 980px; margin: 0 auto; }
h1 { font-size: 22px; margin: 0 0 8px; }
.sub { color: #666; font-size: 13px; margin-bottom: 18px; }
.progress { background: #ece9f5; border-radius: 8px; height: 14px; overflow: hidden; margin-bottom: 8px; }
.bar { background: linear-gradient(90deg,#8a5cf6,#ec4899); height: 100%; width: 0%; transition: width .3s; }
.progress-text { font-size: 13px; color: #555; margin-bottom: 16px; }
.filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.filters button { border: 1px solid #ccc; background: #fff; padding: 6px 14px; border-radius: 20px; cursor: pointer; font-size: 13px; }
.filters button.active { background: #8a5cf6; color: #fff; border-color: #8a5cf6; }
.card { background: #fff; border-radius: 12px; padding: 18px 20px; margin-bottom: 14px; box-shadow: 0 1px 3px rgba(0,0,0,.05); border-left: 4px solid #ccc; }
.card.urgent { border-left-color: #e74c3c; }
.card.normal { border-left-color: #f39c12; }
.card.thanks { border-left-color: #27ae60; }
.card.done { opacity: .55; }
.row { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.priority { font-weight: 700; font-size: 14px; }
.meta { font-size: 12px; color: #777; }
.product { font-size: 14px; font-weight: 600; margin: 6px 0 4px; color: #1a1a1a; }
.rating { color: #f5b50a; font-size: 14px; }
.review { background: #f8f9fb; border-radius: 8px; padding: 10px 12px; margin: 8px 0; font-size: 13.5px; line-height: 1.55; white-space: pre-wrap; color: #333; }
.reply { background: #f3edff; border-radius: 8px; padding: 12px; font-size: 14px; line-height: 1.7; color: #2d1b5e; margin: 8px 0; white-space: pre-wrap; }
.actions { display: flex; gap: 8px; flex-wrap: wrap; }
.btn { border: none; border-radius: 6px; padding: 8px 14px; font-size: 13px; cursor: pointer; font-weight: 600; }
.btn-copy { background: #8a5cf6; color: #fff; }
.btn-copy:hover { background: #7048d6; }
.btn-done { background: #27ae60; color: #fff; }
.btn-done:hover { background: #1f8a4d; }
.btn-undo { background: #95a5a6; color: #fff; }
.copied { background: #27ae60 !important; }
.id-line { font-size: 11px; color: #999; margin-top: 6px; }
</style>
</head>
<body>
<div class="wrap">
  <h1>✨ __TITLE__</h1>
  <div class="sub">우선순위순(🔴긴급 → 🟡일반 → 🟢감사)으로 정렬됨. [📋 답글 복사] → 판매자센터 답변칸에 Ctrl+V.</div>
  <div class="progress"><div class="bar" id="bar"></div></div>
  <div class="progress-text" id="progressText">진행률 계산 중...</div>
  <div class="filters">
    <button data-f="all" class="active">전체</button>
    <button data-f="urgent">🔴 긴급</button>
    <button data-f="normal">🟡 일반</button>
    <button data-f="thanks">🟢 감사</button>
    <button data-f="pending">미완료</button>
    <button data-f="done">완료</button>
  </div>
  <div id="list"></div>
</div>
<script>
const DATA = __DATA__;
const KEY_DONE = 'replymate_done_v1';
let done = JSON.parse(localStorage.getItem(KEY_DONE) || '{}');
let filter = 'all';
function priorityClass(p) { if (p.includes('긴급')) return 'urgent'; if (p.includes('일반')) return 'normal'; if (p.includes('감사')) return 'thanks'; return ''; }
function stars(n) { n = parseInt(n) || 0; return '★'.repeat(n) + '☆'.repeat(5 - n); }
function escapeHtml(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function updateProgress() {
  const total = DATA.length;
  const completed = DATA.filter((r, i) => done[r.product_no + '_' + i]).length;
  const pct = total ? (completed / total * 100) : 0;
  document.getElementById('bar').style.width = pct + '%';
  document.getElementById('progressText').textContent = completed + ' / ' + total + ' 완료 (' + pct.toFixed(0) + '%)';
}
function render() {
  const list = document.getElementById('list'); list.innerHTML = '';
  let shown = 0;
  DATA.forEach((r, idx) => {
    const cls = priorityClass(r.priority);
    const isDone = !!done[r.product_no + '_' + idx];
    if (filter === 'pending' && isDone) return;
    if (filter === 'done' && !isDone) return;
    if (filter === 'urgent' && cls !== 'urgent') return;
    if (filter === 'normal' && cls !== 'normal') return;
    if (filter === 'thanks' && cls !== 'thanks') return;
    shown++;
    const card = document.createElement('div');
    card.className = 'card ' + cls + (isDone ? ' done' : '');
    card.innerHTML = '<div class="row"><div><div class="priority">' + escapeHtml(r.priority) + '</div><div class="product">' + escapeHtml(r.product_name) + '</div><div class="rating">' + stars(r.rating) + ' (' + r.rating + ')</div></div><div class="meta">' + escapeHtml(r.buyer_id) + ' · ' + escapeHtml(r.received_at) + '</div></div><div class="review">💬 ' + escapeHtml(r.review) + '</div><div class="reply">' + escapeHtml(r.reply) + '</div><div class="actions"><button class="btn btn-copy" data-copy="' + idx + '">📋 답글 복사</button>' + (isDone ? '<button class="btn btn-undo" data-undo="' + idx + '">↩ 완료 취소</button>' : '<button class="btn btn-done" data-done="' + idx + '">✅ 등록완료</button>') + '</div><div class="id-line">상품번호: ' + escapeHtml(r.product_no) + ' · 주문번호: ' + escapeHtml(String(r.order_no)) + '</div>';
    list.appendChild(card);
  });
  if (shown === 0) list.innerHTML = '<div class="card">표시할 항목이 없습니다.</div>';
  updateProgress();
}
document.addEventListener('click', async (e) => {
  const t = e.target;
  if (t.dataset.copy !== undefined) {
    const idx = parseInt(t.dataset.copy);
    try { await navigator.clipboard.writeText(DATA[idx].reply); const orig = t.textContent; t.textContent = '✅ 복사됨!'; t.classList.add('copied'); setTimeout(() => { t.textContent = orig; t.classList.remove('copied'); }, 1400); }
    catch (err) { alert('복사 실패: ' + err); }
  }
  if (t.dataset.done !== undefined) { const idx = parseInt(t.dataset.done); done[DATA[idx].product_no + '_' + idx] = true; localStorage.setItem(KEY_DONE, JSON.stringify(done)); render(); }
  if (t.dataset.undo !== undefined) { const idx = parseInt(t.dataset.undo); delete done[DATA[idx].product_no + '_' + idx]; localStorage.setItem(KEY_DONE, JSON.stringify(done)); render(); }
  if (t.dataset.f !== undefined) { filter = t.dataset.f; document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('active', b.dataset.f === filter)); render(); }
});
render();
</script>
</body>
</html>`;
