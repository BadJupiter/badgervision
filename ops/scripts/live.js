/* ═══════════════════════════════════════════
   LIVE DATA — /ips/ops/dataset wiring

   Strategy: the server returns data in the exact
   shapes of the data.js placeholder globals, and
   this module swaps the ARRAY CONTENTS in place
   (JOBS, TAG_ORDER, MONTHLY_DATA are const
   bindings, so they are mutated, never reassigned).
   Every existing render function then works
   untouched. If the fetch fails — API down, user
   not admin, QBO never connected — the placeholder
   data stays and the banner says so. data.js thus
   doubles as the demo/fallback dataset.

   daysInTag = days the invoice has sat in its
   current Job Status, measured from when OUR sync
   first saw the status change (QBO keeps no
   history). It starts accruing from first sync, so
   fresh deployments show 0d everywhere for a day.
════════════════════════════════════════════ */

let OPS_LIVE = false;      // true once a dataset fetch has succeeded
let OPS_SUMMARY = null;    // summary block from the server
let OPS_SYNC = null;       // {last_sync, customers, invoices}
let OPS_ENV = null;        // 'sandbox' | 'production'

const fmtMoney = n => '$' + (n || 0).toLocaleString('en-US',
  { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const fmtMoneyK = n => n >= 1000000 ? '$' + (n/1000000).toFixed(2) + 'M'
  : n >= 1000 ? '$' + (n/1000).toFixed(0) + 'k' : fmtMoney(n);

async function fetchOpsDataset() {
  if (typeof userToken === 'undefined' || !userToken) {
    updateDataBanner();
    return false;
  }
  try {
    const res = await fetch(serverURL + '/ips/ops/dataset', {
      headers: { 'X-User-Token': userToken },
    });
    if (!res.ok) {
      console.warn('[live] dataset fetch failed:', res.status);
      updateDataBanner();
      return false;
    }
    applyOpsDataset(await res.json());
    return true;
  } catch (e) {
    console.warn('[live] dataset fetch error:', e);
    updateDataBanner();
    return false;
  }
}

function applyOpsDataset(d) {
  JOBS.length = 0;
  d.jobs.forEach(j => JOBS.push(j));
  TAG_ORDER.length = 0;
  d.tag_order.forEach(t => TAG_ORDER.push(t));
  MONTHLY_DATA.length = 0;
  d.months.forEach(m => MONTHLY_DATA.push(m));
  OPS_SUMMARY = d.summary;
  OPS_SYNC = d.sync;
  OPS_ENV = d.environment;
  OPS_LIVE = true;
  updateDataBanner();
}

/* ── banner: data provenance + sync button ── */

function updateDataBanner() {
  const b = document.getElementById('dataBanner');
  if (!b) return;
  if (!OPS_LIVE) {
    b.innerHTML = '⚠ Placeholder data — API unreachable or no admin session';
    return;
  }
  const when = OPS_SYNC?.last_sync
    ? new Date(OPS_SYNC.last_sync).toLocaleString('en-US',
        { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
    : 'unknown';
  const envNote = OPS_ENV === 'sandbox' ? ' (SANDBOX)' : '';
  b.innerHTML =
    `QuickBooks data${envNote} — last synced ${when} ` +
    `<button id="syncBtn" onclick="syncFromQB()" ` +
    `style="margin-left:10px;padding:2px 10px;font:inherit;font-size:12px;` +
    `cursor:pointer;border:1px solid currentColor;border-radius:4px;` +
    `background:transparent;color:inherit">⟳ Sync from QuickBooks</button>` +
    `<span id="syncMsg" style="margin-left:8px"></span>`;
}

async function syncFromQB() {
  const btn = document.getElementById('syncBtn');
  const msg = document.getElementById('syncMsg');
  if (btn) { btn.disabled = true; btn.textContent = '⟳ Syncing…'; }
  try {
    const res = await fetch(serverURL + '/ips/ops/sync', {
      method: 'POST',
      headers: { 'X-User-Token': userToken },
    });
    if (res.status === 429) {
      if (msg) msg.textContent = 'Already fresh (synced <1 min ago)';
    } else if (!res.ok) {
      if (msg) msg.textContent = 'Sync failed — see server logs';
      return;
    } else {
      const r = await res.json();
      if (msg) msg.textContent =
        `Updated: ${r.invoices} invoice${r.invoices === 1 ? '' : 's'}, ` +
        `${r.customers} customer${r.customers === 1 ? '' : 's'}`;
    }
    await fetchOpsDataset();
    rerenderAll();
  } finally {
    const btn2 = document.getElementById('syncBtn');
    if (btn2) { btn2.disabled = false; btn2.textContent = '⟳ Sync from QuickBooks'; }
  }
}

function rerenderAll() {
  if (typeof renderOverview === 'function') renderOverview();
  if (typeof renderTracker === 'function') renderTracker();
  if (typeof renderMonthTabs === 'function') renderMonthTabs();
  if (typeof renderMonthDetail === 'function') renderMonthDetail();
  if (typeof renderPipelineExec === 'function') renderPipelineExec();
}

/* ── overview page (static HTML until live data arrives) ── */

const OV_COLORS = ['var(--accent)', 'var(--purple)', 'var(--green)',
                   'var(--amber)', 'var(--fg3)'];

const STATUS_COLORS = {
  'Paid': 'var(--green)',
  'Cust Invoice': 'var(--accent)',
  'Invoice Needs Adjusted': 'var(--red)',
  'Pre-built Invoice not complete': 'var(--amber)',
};

function ovBarList(rows, valFn, labelFn, colorFn) {
  const max = Math.max(...rows.map(valFn), 1);
  return rows.map((r, i) => `<div class="ov-item">
    <span class="ov-item-label" style="color:${colorFn(r, i)};font-weight:600">${labelFn(r)}</span>
    <div class="ov-bar-wrap"><div class="ov-bar" style="width:${(valFn(r)/max*100).toFixed(0)}%;background:${colorFn(r, i)}"></div></div>
    <span class="ov-item-val">${valFn(r).toLocaleString()} jobs</span>
  </div>`).join('');
}

function renderOverview() {
  if (!OPS_LIVE || !OPS_SUMMARY) return;   // demo: leave the static HTML
  const s = OPS_SUMMARY;
  const monthName = new Date().toLocaleDateString('en-US', { month: 'short' });

  const card = (id, label, cls, value, meta) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = `<div class="stat-label">${label}</div>
      <div class="stat-value ${cls}">${value}</div>
      <div class="stat-meta">${meta}</div>`;
  };
  card('ovCard1', 'Invoices YTD', 'blue', s.ytd_count.toLocaleString(),
       fmtMoneyK(s.ytd_total) + ' invoiced');
  card('ovCard2', monthName + ' Revenue', 'green', fmtMoneyK(s.month_total),
       'of ' + fmtMoneyK(s.month_goal) + ' goal');
  card('ovCard3', 'Open Balance', 'amber', fmtMoneyK(s.open_balance),
       s.open_count.toLocaleString() + ' open invoices');
  const needsAdj = JOBS.filter(j => j.qbTag === 'Invoice Needs Adjusted');
  card('ovCard4', 'Needs Adjusted', 'red', needsAdj.length,
       fmtMoneyK(needsAdj.reduce((t, j) => t + (j.amount || 0), 0)) + ' held up');

  // goal bar
  const pct = Math.min(100, s.month_total / s.month_goal * 100);
  const set = (id, fn) => { const el = document.getElementById(id); if (el) fn(el); };
  set('ovGoalLabel', el => el.textContent = monthName + ' Goal');
  set('ovGoalFill', el => el.style.width = pct.toFixed(1) + '%');
  set('ovGoalPct', el => el.textContent = pct.toFixed(1) + '%');
  set('ovGoalAmt', el => el.textContent =
      fmtMoney(s.month_total) + ' / ' + fmtMoney(s.month_goal));

  // jobs by client (top 4)
  set('ovClients', el => el.innerHTML = ovBarList(
    s.by_client.slice(0, 4), c => c.count, c => c.client,
    (c, i) => OV_COLORS[i % OV_COLORS.length]));

  // status breakdown (top 5)
  set('ovStatuses', el => el.innerHTML = ovBarList(
    s.by_status.slice(0, 5), r => r.count, r => r.status,
    (r, i) => STATUS_COLORS[r.status] || OV_COLORS[i % OV_COLORS.length]));

  // recent activity = latest QBO edits
  set('ovActivity', el => el.innerHTML = s.recent.map(r => {
    const when = r.updated_at
      ? new Date(r.updated_at).toLocaleDateString('en-US',
          { month: 'short', day: 'numeric' })
      : '';
    const dot = STATUS_COLORS[r.status] || 'var(--fg3)';
    return `<div class="activity-item">
      <div class="activity-dot" style="background:${dot}"></div>
      <div class="activity-text"><strong>${r.num || ''}</strong> — ${r.project} → ${r.status}</div>
      <div class="activity-time">${when}</div>
    </div>`;
  }).join(''));

  // execution page goal cards (ids exist in its static HTML)
  const ANNUAL_GOAL = s.month_goal * 12;
  const ytdPct = Math.min(100, s.ytd_total / ANNUAL_GOAL * 100);
  set('ytdAmount', el => el.textContent = fmtMoney(s.ytd_total));
  set('ytdPct', el => el.textContent = ytdPct.toFixed(0) + '%');
  set('ytdBar', el => el.style.width = ytdPct.toFixed(1) + '%');
  const mPct = Math.min(100, s.month_total / s.month_goal * 100);
  set('novAmount', el => {
    el.textContent = fmtMoney(s.month_total);
    const label = el.closest('.exec-goal-card')?.querySelector('.exec-goal-label');
    if (label) label.textContent = new Date().toLocaleDateString('en-US',
      { month: 'long', year: 'numeric' }) + ' Goal';
  });
  set('novPct', el => el.textContent = mPct.toFixed(0) + '%');
  set('novBar', el => el.style.width = mPct.toFixed(1) + '%');
}
