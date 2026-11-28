/* ═══════════════════════════════════════════
   AREAS — region breakdown by area manager,
   weekly / monthly recaps
════════════════════════════════════════════ */

let areasView = 'overview';
let selectedMgrId = null;

function setAreasView(v) {
  areasView = v;
  selectedMgrId = null;
  document.querySelectorAll('.areas-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  renderAreasContent();
}

function selectMgr(id) {
  selectedMgrId = id;
  renderAreasContent();
}

function renderAreas() {
  const container = document.getElementById('areasContainer');
  if (!container) return;
  container.innerHTML = `
    <div class="areas-subnav">
      <button class="areas-tab-btn active" data-view="overview" onclick="setAreasView('overview')">Overview</button>
      <button class="areas-tab-btn" data-view="weekly" onclick="setAreasView('weekly')">Weekly Recap</button>
      <button class="areas-tab-btn" data-view="monthly" onclick="setAreasView('monthly')">Monthly Recap</button>
    </div>
    <div id="areasContent"></div>
  `;
  renderAreasContent();
}

function renderAreasContent() {
  const el = document.getElementById('areasContent');
  if (!el) return;
  if (areasView === 'overview') el.innerHTML = buildAreasOverview();
  else el.innerHTML = buildRecapView(areasView);
}

function buildAreasOverview() {
  const fmcna = AREA_MANAGERS.filter(m => m.client === 'FMCNA');
  const lumen = AREA_MANAGERS.filter(m => m.client === 'Lumen');
  function mgrCard(m) {
    const jobs = JOBS.filter(j => m.states.includes(j.state) && j.client === m.client);
    const red = jobs.filter(j => j.daysInTag >= 14).length;
    const yel = jobs.filter(j => j.daysInTag >= 7 && j.daysInTag < 14).length;
    const grn = jobs.filter(j => j.daysInTag < 7).length;
    const hasAlert = red > 0 || yel > 0;
    return `
      <div class="mgr-card ${hasAlert ? 'mgr-card-alert' : ''}" style="border-top:3px solid ${m.accent}">
        <div class="mgr-card-head">
          <div>
            <div class="mgr-card-name">${m.name}</div>
            <div class="mgr-card-title">${m.region} · ${m.client}</div>
          </div>
          <div class="mgr-card-count" style="color:${m.accent}">${jobs.length} jobs</div>
        </div>
        <div class="mgr-age-row">
          ${red > 0 ? `<span class="age-pill age-red">🔴 ${red} red</span>` : ''}
          ${yel > 0 ? `<span class="age-pill age-yellow">🟡 ${yel} yellow</span>` : ''}
          ${grn > 0 ? `<span class="age-pill age-green">🟢 ${grn} green</span>` : ''}
          ${jobs.length === 0 ? `<span style="font-size:11px;color:var(--fg3)">No active jobs</span>` : ''}
        </div>
        <div class="mgr-top-jobs">
          ${jobs.slice(0,3).map(j => `<div class="mgr-job-row"><span class="mgr-job-name">${j.project.split('—')[1]?.trim() || j.project}</span><span class="mgr-job-tag">${j.qbTag}</span></div>`).join('')}
        </div>
      </div>
    `;
  }
  return `
    <div style="margin-bottom:24px">
      <div class="areas-section-bar" style="background:var(--accent-dim);color:var(--accent)">FMCNA Area Managers</div>
      <div class="mgr-card-grid">${fmcna.map(m => mgrCard(m)).join('')}</div>
    </div>
    <div>
      <div class="areas-section-bar" style="background:var(--purple-dim);color:var(--purple)">Lumen Area Managers</div>
      <div class="mgr-card-grid">${lumen.map(m => mgrCard(m)).join('')}</div>
    </div>
  `;
}

function buildRecapView(period) {
  const isWeekly = period === 'weekly';
  const periodLabel = isWeekly ? 'Week of Nov 11–15, 2026' : 'Month of November 2026';
  // If a manager is selected, show their individual recap
  if (selectedMgrId) {
    const mgr = AREA_MANAGERS.find(m => m.id === selectedMgrId);
    if (mgr) return buildMgrRecap(mgr, isWeekly, periodLabel);
  }
  // Otherwise show the manager picker
  return buildMgrPicker(isWeekly, periodLabel);
}

function buildMgrPicker(isWeekly, periodLabel) {
  const fmcna = AREA_MANAGERS.filter(m => m.client === 'FMCNA');
  const lumen = AREA_MANAGERS.filter(m => m.client === 'Lumen');
  function pickerRow(m) {
    const jobs = JOBS.filter(j => m.states.includes(j.state) && j.client === m.client);
    const alerts = isWeekly ? m.weeklyAlerts : m.monthlyAlerts;
    return `
      <button class="mgr-picker-row" onclick="selectMgr('${m.id}')">
        <div class="mgr-picker-info">
          <div class="mgr-picker-name">${m.name}</div>
          <div class="mgr-picker-region">${m.region}</div>
        </div>
        <div class="mgr-picker-meta">
          <span style="font-size:12px;color:var(--fg2)">${jobs.length} jobs</span>
          ${alerts.length > 0 ? `<span class="age-pill age-red" style="font-size:10px">${alerts.length} alert${alerts.length>1?'s':''}</span>` : `<span class="age-pill age-green" style="font-size:10px">✓ clean</span>`}
        </div>
        <span style="color:var(--fg3);font-size:16px">›</span>
      </button>
    `;
  }
  return `
    <div class="recap-report">
      <div class="recap-report-header">
        <div>
          <div class="recap-report-title">${isWeekly ? 'Weekly' : 'Monthly'} Recap</div>
          <div class="recap-report-date">${periodLabel} · Select an area manager</div>
        </div>
      </div>
      <div style="margin-bottom:16px">
        <div class="areas-section-bar" style="background:var(--accent-dim);color:var(--accent);margin-bottom:8px">FMCNA</div>
        ${fmcna.map(m => pickerRow(m)).join('')}
      </div>
      <div>
        <div class="areas-section-bar" style="background:var(--purple-dim);color:var(--purple);margin-bottom:8px">Lumen</div>
        ${lumen.map(m => pickerRow(m)).join('')}
      </div>
    </div>
  `;
}

function buildMgrRecap(mgr, isWeekly, periodLabel) {
  const jobs = JOBS.filter(j => mgr.states.includes(j.state) && j.client === mgr.client);
  const highlights = isWeekly ? mgr.weeklyHighlights : mgr.monthlyHighlights;
  const alerts = isWeekly ? mgr.weeklyAlerts : mgr.monthlyAlerts;
  const red = jobs.filter(j => j.daysInTag >= 14).length;
  const yel = jobs.filter(j => j.daysInTag >= 7 && j.daysInTag < 14).length;
  const grn = jobs.filter(j => j.daysInTag < 7).length;
  const pipeline = jobs.reduce((a,j) => a+j.amount, 0);
  return `
    <div class="recap-report">
      <div class="recap-report-header">
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">
            <button onclick="selectedMgrId=null;renderAreasContent()" style="background:none;border:none;cursor:pointer;color:var(--fg3);font-size:13px;padding:0">← All managers</button>
          </div>
          <div class="recap-report-title">${mgr.name} — ${isWeekly ? 'Weekly' : 'Monthly'} Recap</div>
          <div class="recap-report-date">${periodLabel} · ${mgr.region} · ${mgr.client}</div>
        </div>
        <div class="recap-report-badges">
          <span class="badge" style="background:${mgr.accent === 'var(--accent)' ? 'var(--accent-dim)' : 'var(--purple-dim)'};color:${mgr.accent}">${mgr.client}</span>
        </div>
      </div>
      <div class="recap-section" style="border-left:3px solid ${mgr.accent}">
        <div class="recap-two-col">
          <div>
            <div class="recap-col-label">Highlights</div>
            <ul class="recap-list">${highlights.map(h => `<li>${h}</li>`).join('')}</ul>
          </div>
          <div>
            <div class="recap-col-label">Age Alerts</div>
            ${alerts.length > 0 ? `<div class="recap-alerts">${alerts.map(a => `
              <div class="recap-alert-row">
                ${ageBadge(a.days)}
                <span class="recap-alert-name">${a.label}</span>
                <span class="recap-alert-tag">${a.tag}</span>
              </div>`).join('')}</div>` : `<div style="font-size:12px;color:var(--green);font-weight:600">✅ No age alerts</div>`}
          </div>
        </div>
        <div class="recap-stat-row">
          <div class="recap-stat"><span class="recap-stat-n">${red}</span><span class="recap-stat-l" style="color:var(--red)">Red</span></div>
          <div class="recap-stat"><span class="recap-stat-n">${yel}</span><span class="recap-stat-l" style="color:var(--amber)">Yellow</span></div>
          <div class="recap-stat"><span class="recap-stat-n">${grn}</span><span class="recap-stat-l" style="color:var(--green)">Green</span></div>
          <div class="recap-stat"><span class="recap-stat-n">$${Math.round(pipeline/1000)}k</span><span class="recap-stat-l">Pipeline</span></div>
        </div>
      </div>
      <div style="margin-top:16px">
        <div class="recap-col-label" style="margin-bottom:8px">Active Jobs</div>
        ${jobs.length > 0 ? `<div style="display:flex;flex-direction:column;gap:6px">${jobs.map(j => `
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px">
            <div>
              <div style="font-size:13px;font-weight:600;color:var(--fg)">${j.project.split('—')[1]?.trim() || j.project}</div>
              <div style="font-size:11px;color:var(--fg3);margin-top:2px">${j.qbTag} · ${j.tech || '—'}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
              ${ageBadge(j.daysInTag)}
              <span style="font-size:12px;color:var(--fg2)">$${j.amount.toLocaleString()}</span>
            </div>
          </div>`).join('')}</div>` : `<div style="font-size:13px;color:var(--fg3)">No active jobs for this manager.</div>`}
      </div>
    </div>
  `;
}
