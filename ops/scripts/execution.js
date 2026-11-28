/* ═══════════════════════════════════════════
   EXECUTION — goals, monthly breakdown,
   invoicing pipeline
════════════════════════════════════════════ */

let selectedMonth = 10; // default to Nov (index 10)

function renderMonthTabs() {
  const bar = document.getElementById('monthTabBar');
  if (!bar) return;
  bar.innerHTML = MONTHLY_DATA.map((m, i) => {
    const pct = Math.min(100, (m.amount / m.goal) * 100);
    const color = pct === 0 ? 'var(--fg3)' : pct >= 50 ? 'var(--green)' : pct >= 20 ? 'var(--amber)' : 'var(--red)';
    const isActive = i === selectedMonth;
    return `<div onclick="selectMonth(${i})" style="
      flex:1;min-width:52px;padding:10px 6px 8px;cursor:pointer;text-align:center;
      border-bottom:2px solid ${isActive ? 'var(--accent)' : 'transparent'};
      background:${isActive ? 'var(--accent-dim)' : 'transparent'};
      transition:background .15s;
    ">
      <div style="font-family:'Barlow',sans-serif;font-weight:700;font-size:12px;color:${isActive ? 'var(--accent)' : 'var(--fg2)'}">${m.short}</div>
      <div style="font-size:10px;color:${color};font-weight:600;margin-top:2px">${m.amount > 0 ? '$' + (m.amount >= 1000 ? Math.round(m.amount/1000) + 'k' : m.amount) : '—'}</div>
      <div style="margin-top:4px;height:3px;background:var(--border);border-radius:2px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:${color};border-radius:2px"></div>
      </div>
    </div>`;
  }).join('');
}

function selectMonth(i) {
  selectedMonth = i;
  renderMonthTabs();
  renderMonthDetail();
}

function renderMonthDetail() {
  const panel = document.getElementById('monthDetailPanel');
  if (!panel) return;
  const m = MONTHLY_DATA[selectedMonth];
  const pct = Math.min(100, (m.amount / m.goal) * 100);
  const remaining = Math.max(0, m.goal - m.amount);
  const color = pct === 0 ? 'var(--fg3)' : pct >= 50 ? 'var(--green)' : pct >= 20 ? 'var(--amber)' : 'var(--red)';

  if (m.invoices.length === 0) {
    panel.innerHTML = `
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px;flex-wrap:wrap">
        <div>
          <span style="font-family:'Barlow',sans-serif;font-weight:800;font-size:22px;color:var(--fg3)">$0</span>
          <span style="font-size:12px;color:var(--fg3);margin-left:6px">entered · ${m.month} 2026</span>
        </div>
      </div>
      <div style="font-size:13px;color:var(--fg3);font-style:italic">No invoices entered yet for ${m.month}.</div>`;
    return;
  }

  const total = m.invoices.reduce((s, v) => s + v.amount, 0);
  panel.innerHTML = `
    <div style="display:flex;align-items:center;gap:20px;margin-bottom:14px;flex-wrap:wrap">
      <div>
        <span style="font-family:'Barlow',sans-serif;font-weight:800;font-size:24px;color:${color}">$${total.toLocaleString()}</span>
        <span style="font-size:12px;color:var(--fg3);margin-left:8px">entered · ${m.month} 2026</span>
      </div>
      <div style="flex:1;min-width:120px">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px">
          <span style="font-size:11px;color:var(--fg3)">Progress to $200k</span>
          <span style="font-size:11px;font-weight:700;color:${color}">${pct.toFixed(1)}%</span>
        </div>
        <div style="background:var(--border);border-radius:4px;height:6px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:${color};border-radius:4px"></div>
        </div>
        <div style="font-size:11px;color:var(--fg3);margin-top:3px">$${remaining.toLocaleString()} remaining</div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:4px">
      ${m.invoices.map(inv => `
        <div style="display:flex;align-items:center;gap:10px;padding:7px 10px;background:var(--surface2);border:1px solid var(--border);border-radius:6px">
          <span style="font-family:'IBM Plex Sans',monospace;font-size:11px;font-weight:600;color:var(--accent);flex-shrink:0;min-width:90px">${inv.num}</span>
          <span style="font-size:12px;color:var(--fg2);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${inv.project}</span>
          <span style="font-family:'Barlow',sans-serif;font-size:13px;font-weight:700;color:var(--fg);flex-shrink:0">${inv.amount > 0 ? '$' + inv.amount.toLocaleString() : '—'}</span>
        </div>`).join('')}
    </div>`;
}

function initExecution() {
  renderMonthTabs();
  renderMonthDetail();
  renderPipelineExec();
}

/* ── INVOICING PIPELINE (bottom of Execution) ── */

function agingClass(days) {
  if (days >= 21) return 'p-card-age-red';
  if (days >= 14) return 'p-card-age-amber';
  return 'p-card-age-green';
}

function extractContact(job) {
  const notes = (job.notes || '').toLowerCase();
  const allContacts = [...(CLIENT_CONTACTS['FMCNA'] || []), ...(CLIENT_CONTACTS['Lumen'] || [])];
  for (const c of allContacts) {
    if (notes.includes(c.name.toLowerCase())) return c;
  }
  const clientContacts = CLIENT_CONTACTS[job.client];
  if (clientContacts && clientContacts.length) return clientContacts[0];
  return null;
}

function pipelineCard(job, chaseTarget) {
  const days = job.daysInTag;
  const ageCls = agingClass(days);
  const fmt$ = n => n > 0 ? '$' + n.toLocaleString('en-US', {minimumFractionDigits:0, maximumFractionDigits:0}) : '—';
  const contact = chaseTarget === 'client' ? extractContact(job) : null;
  const leftBorderClass = days >= 21 ? ' p-card-critical' : days >= 14 ? ' p-card-aging' : '';

  const contactHtml = contact
    ? `<div class="p-card-contact">
         <span class="p-card-contact-badge p-card-contact-orange">📞 ${contact.name}</span>
         <span class="p-card-contact-role">${contact.role}</span>
       </div>`
    : '';

  const notesHtml = job.notes
    ? `<div class="p-card-notes">${job.notes}</div>`
    : '';

  // Action buttons based on chase target. The ✓ buttons are stubs until the
  // QB integration exists — they say so rather than silently doing nothing.
  const actionsHtml = chaseTarget === 'sub'
    ? `<div class="p-card-actions">
         <button class="p-card-btn p-card-btn-orange" onclick="event.stopPropagation();alert('Mark \\'${job.num}\\' sub invoice received — needs the QB integration to log this')">✓ Sub Invoice Received</button>
         <button class="p-card-btn p-card-btn-ghost"  onclick="event.stopPropagation();openJobDetail('${job.num}')">View</button>
       </div>`
    : chaseTarget === 'client'
    ? `<div class="p-card-actions">
         <button class="p-card-btn p-card-btn-orange" onclick="event.stopPropagation();alert('Mark \\'${job.num}\\' PO received — needs the QB integration to move to SP Invoice')">✓ PO Received</button>
         <button class="p-card-btn p-card-btn-ghost"  onclick="event.stopPropagation();openJobDetail('${job.num}')">View</button>
       </div>`
    : '';

  return `<div class="p-card${leftBorderClass}" onclick="openJobDetail('${job.num}')">
    <div class="p-card-amount">${fmt$(job.amount)}</div>
    <div class="p-card-title">${job.project}</div>
    <div class="p-card-meta">
      <span class="p-card-num">${job.num}</span>
      <span class="p-card-client">${job.client}</span>
      <span class="p-card-age ${ageCls}">${days}d</span>
    </div>
    ${contactHtml}
    ${notesHtml}
    ${actionsHtml}
  </div>`;
}

function renderPipelineExec() {
  const col1Tags = ['SP Complete', 'Pre-built Invoice not complete'];
  const col1 = JOBS.filter(j => col1Tags.includes(j.qbTag)).sort((a,b) => b.daysInTag - a.daysInTag);
  const col2Tags = ['Invoice Needs Adjusted', 'P.O. to SP'];
  const col2 = JOBS.filter(j => col2Tags.includes(j.qbTag)).sort((a,b) => b.daysInTag - a.daysInTag);
  const allAR = [...col1, ...col2];
  const totalAR = allAR.reduce((s,j) => s + j.amount, 0);
  const critical = allAR.filter(j => j.daysInTag >= 21).length;
  const aging    = allAR.filter(j => j.daysInTag >= 14 && j.daysInTag < 21).length;
  const fresh    = allAR.filter(j => j.daysInTag < 14).length;
  const fmt$ = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:0, maximumFractionDigits:0});
  const fmtK = n => n >= 1000 ? '$' + (n/1000).toFixed(0) + 'k' : fmt$(n);

  // Hero
  const heroAmount = document.getElementById('heroAmountExec');
  if (heroAmount) heroAmount.textContent = fmt$(totalAR);
  const heroSub = document.getElementById('heroSubExec');
  if (heroSub) heroSub.textContent = `${allAR.length} open jobs · sub vendors & client follow-ups`;
  const heroBadges = document.getElementById('heroBadgesExec');
  if (heroBadges) heroBadges.innerHTML = `
    ${critical > 0 ? `<div class="phero-badge phero-badge-red">🔴 ${critical} critical <span style="font-weight:400;opacity:.7">21d+</span></div>` : ''}
    ${aging > 0    ? `<div class="phero-badge phero-badge-amber">⚠️ ${aging} aging <span style="font-weight:400;opacity:.7">14–21d</span></div>` : ''}
    ${fresh > 0    ? `<div class="phero-badge phero-badge-green">✅ ${fresh} fresh <span style="font-weight:400;opacity:.7">&lt;14d</span></div>` : ''}`;

  // KPIs — 3 tiles
  const kpis = document.getElementById('pipelineKpisExec');
  if (kpis) kpis.innerHTML = `
    <div class="pipeline-kpi pipeline-kpi-orange">
      <div class="pipeline-kpi-label">Open AR</div>
      <div class="pipeline-kpi-value" style="color:var(--ips-orange)">${fmtK(totalAR)}</div>
      <div class="pipeline-kpi-meta">${allAR.length} jobs blocking payment</div>
    </div>
    <div class="pipeline-kpi pipeline-kpi-amber">
      <div class="pipeline-kpi-label">Needs Invoice</div>
      <div class="pipeline-kpi-value" style="color:var(--amber)">${col1.length}</div>
      <div class="pipeline-kpi-meta">Sub invoice pending · ${fmtK(col1.reduce((s,j)=>s+j.amount,0))}</div>
    </div>
    <div class="pipeline-kpi pipeline-kpi-red">
      <div class="pipeline-kpi-label">Client Action</div>
      <div class="pipeline-kpi-value" style="color:var(--red)">${col2.length}</div>
      <div class="pipeline-kpi-meta">PO or approval needed · ${fmtK(col2.reduce((s,j)=>s+j.amount,0))}</div>
    </div>`;

  // Columns
  const empty = `<div style="color:var(--fg3);font-size:12px;padding:16px 6px;text-align:center">All clear ✓</div>`;
  const c1cnt = document.getElementById('col1CountExec');
  const c2cnt = document.getElementById('col2CountExec');
  if (c1cnt) c1cnt.textContent = col1.length + ' jobs';
  if (c2cnt) c2cnt.textContent = col2.length + ' jobs';
  const c1 = document.getElementById('col1CardsExec');
  const c2 = document.getElementById('col2CardsExec');
  if (c1) c1.innerHTML = col1.length ? col1.map(j => pipelineCard(j, 'sub')).join('') : empty;
  if (c2) c2.innerHTML = col2.length ? col2.map(j => pipelineCard(j, 'client')).join('') : empty;
}
