/* ═══════════════════════════════════════════
   BILLAGE — sub-contractor billing
   reconciliation (cost vs. billed)

   Persistence note: the prototype stored the
   per-row IPS date and attached sub-invoice PDF
   in the claude.ai artifact's db/assets, which
   don't exist on a static site. Until a server
   endpoint exists: dates persist in localStorage
   (this browser only); attachments live only for
   the current session (object URLs). The render
   code is structured so a real API can slot into
   saveVeDate()/uploadVeFile() without touching
   anything else.
════════════════════════════════════════════ */

const VE_STORE_KEY = 'ops-billage';

let villageInited = false;
let veJobData = {};        // ipsInv → {ipsDate}            (localStorage)
let veSessionFiles = {};   // ipsInv → {url, name}          (this session only)

function veLoadStore() {
  try {
    veJobData = JSON.parse(localStorage.getItem(VE_STORE_KEY) || '{}');
  } catch (_) {
    veJobData = {};
  }
}

function veSaveStore() {
  try {
    localStorage.setItem(VE_STORE_KEY, JSON.stringify(veJobData));
    return true;
  } catch (_) {
    return false;
  }
}

function initVillage() {
  if (villageInited) { renderVillageJobs(); return; }
  villageInited = true;

  veLoadStore();

  // Build vendor filter options
  const vendors = [...new Set(VILLAGE_JOBS.map(j => j.vendor))].sort();
  const veVendor = document.getElementById('veVendor');
  vendors.forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; veVendor.appendChild(o); });

  // Build client filter options
  const clients = [...new Set(VILLAGE_JOBS.map(j => j.client))].sort();
  const veClient = document.getElementById('veClient');
  clients.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; veClient.appendChild(o); });

  renderVendorBars();
  renderVillageJobs();
}

function renderVendorBars() {
  const max = Math.max(...VILLAGE_VENDORS.map(v => v.total));
  const container = document.getElementById('vendorBars');
  if (!container) return;
  const fmtk = n => '$' + (n >= 1000 ? (n/1000).toFixed(0) + 'k' : n.toLocaleString());
  container.innerHTML = VILLAGE_VENDORS.map(v => {
    const pct = (v.total / max * 100).toFixed(1);
    const color = v.name === 'Hawkins' ? 'var(--accent)' : v.name === 'United Engines' ? 'var(--purple)' : v.name === 'RTM Electrical' ? 'var(--amber)' : 'var(--green)';
    return `<div style="padding:12px 16px;border-bottom:1px solid var(--border)">
      <div style="display:flex;justify-content:space-between;margin-bottom:5px">
        <span style="font-size:13px;font-weight:500;color:var(--fg)">${v.name}</span>
        <span style="font-size:13px;font-weight:600;color:${color}">${fmtk(v.total)}</span>
      </div>
      <div style="height:6px;background:var(--border);border-radius:3px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:${color};border-radius:3px;transition:width 0.4s ease"></div>
      </div>
    </div>`;
  }).join('');
}

function renderVillageJobs() {
  const search = (document.getElementById('veSearch')?.value || '').toLowerCase();
  const vendor = document.getElementById('veVendor')?.value || '';
  const client = document.getElementById('veClient')?.value || '';

  let filtered = VILLAGE_JOBS.filter(j => {
    if (vendor && j.vendor !== vendor) return false;
    if (client && j.client !== client) return false;
    if (search && !j.project.toLowerCase().includes(search) && !j.vendor.toLowerCase().includes(search)) return false;
    return true;
  });

  // Update count
  const countEl = document.getElementById('veCount');
  if (countEl) countEl.textContent = `${filtered.length} job${filtered.length !== 1 ? 's' : ''}`;

  // Summary stats
  const totalCost = filtered.reduce((s, j) => s + j.subCost, 0);
  const totalBilled = filtered.reduce((s, j) => s + j.billed, 0);
  const totalProfit = filtered.reduce((s, j) => s + j.profit, 0);
  const avgMarkup = filtered.length ? (filtered.reduce((s, j) => s + j.markup, 0) / filtered.length) : 0;
  const fmt$ = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:0,maximumFractionDigits:0});
  const summaryEl = document.getElementById('veSummaryRow');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="stat-card"><div class="stat-label">Total Sub Cost</div><div class="stat-value" style="color:var(--amber)">${fmt$(totalCost)}</div><div class="stat-meta">${filtered.length} jobs</div></div>
      <div class="stat-card"><div class="stat-label">Total Billed</div><div class="stat-value blue">${fmt$(totalBilled)}</div><div class="stat-meta">IPS invoiced</div></div>
      <div class="stat-card"><div class="stat-label">Total Profit</div><div class="stat-value green">${fmt$(totalProfit)}</div><div class="stat-meta">Gross margin</div></div>
      <div class="stat-card"><div class="stat-label">Avg Markup</div><div class="stat-value" style="color:var(--purple)">${avgMarkup.toFixed(1)}%</div><div class="stat-meta">Average across jobs</div></div>`;
  }

  // Table rows
  const tbody = document.getElementById('veTableBody');
  if (!tbody) return;
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="padding:32px;text-align:center;color:var(--fg3)">No jobs match your filters.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((j, i) => {
    const markupColor = j.markup > 50 ? 'var(--green)' : j.markup > 30 ? 'var(--accent)' : j.markup < 15 ? 'var(--amber)' : 'var(--fg2)';
    const bg = i % 2 === 0 ? 'var(--surface)' : 'var(--surface2)';
    const profitColor = j.profit > 1000 ? 'var(--green)' : j.profit > 0 ? 'var(--fg)' : 'var(--red)';

    // Per-row persisted data
    const savedDate = j.ipsInv ? (veJobData[j.ipsInv]?.ipsDate || '') : '';
    const sessionFile = j.ipsInv ? veSessionFiles[j.ipsInv] : null;

    // Date cell — editable when the row has an IPS invoice #
    const dateCell = j.ipsInv
      ? `<td style="padding:7px 10px;border-bottom:1px solid var(--border);text-align:center">
           <input type="date" value="${savedDate}" data-inv="${j.ipsInv}"
             onchange="saveVeDate(this)" class="ve-date-input" />
         </td>`
      : `<td style="padding:7px 10px;border-bottom:1px solid var(--border);text-align:center;color:var(--fg3);font-size:11px">—</td>`;

    // Attach cell — shows status + upload button or view link
    let attachCell;
    if (!j.ipsInv) {
      attachCell = `<td style="padding:7px 10px;border-bottom:1px solid var(--border);text-align:center;color:var(--fg3);font-size:11px">—</td>`;
    } else if (sessionFile) {
      attachCell = `<td style="padding:7px 10px;border-bottom:1px solid var(--border);text-align:center">
        <div style="display:flex;align-items:center;justify-content:center;gap:6px">
          <span style="color:var(--green);font-size:13px">✓</span>
          <a href="${sessionFile.url}" target="_blank"
             onclick="openVeModal(event,'${j.project.replace(/'/g,"\\'")}','${j.ipsInv}')"
             style="font-size:11px;color:var(--accent);text-decoration:none;border-bottom:1px dotted var(--accent)">View</a>
          <label style="cursor:pointer;font-size:11px;color:var(--fg3)" title="Replace file">
            📎<input type="file" accept=".pdf" data-inv="${j.ipsInv}" onchange="uploadVeFile(this)" style="display:none">
          </label>
        </div>
      </td>`;
    } else {
      attachCell = `<td style="padding:7px 10px;border-bottom:1px solid var(--border);text-align:center">
        <label class="ve-attach-label" title="Attach sub invoice PDF">
          <span>📎</span><span>Attach</span>
          <input type="file" accept=".pdf" data-inv="${j.ipsInv}" onchange="uploadVeFile(this)" style="display:none">
        </label>
      </td>`;
    }

    return `<tr style="background:${bg};font-size:13px">
      <td style="padding:9px 16px;border-bottom:1px solid var(--border);max-width:240px">
        <div style="font-weight:500;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${j.project}</div>
        <div style="font-size:11px;color:var(--fg3);margin-top:1px">${j.client}</div>
      </td>
      <td style="padding:9px 12px;border-bottom:1px solid var(--border);color:var(--fg2)">${j.vendor}</td>
      <td style="padding:9px 12px;border-bottom:1px solid var(--border);text-align:right;color:var(--amber);font-weight:500">${fmt$(j.subCost)}</td>
      <td style="padding:9px 12px;border-bottom:1px solid var(--border);text-align:right;color:var(--accent);font-weight:600">${fmt$(j.billed)}</td>
      <td style="padding:9px 12px;border-bottom:1px solid var(--border);text-align:right;color:${profitColor};font-weight:600">${fmt$(j.profit)}</td>
      <td style="padding:9px 12px;border-bottom:1px solid var(--border);text-align:right">
        <span style="color:${markupColor};font-weight:600">${j.markup.toFixed(1)}%</span>
      </td>
      <td style="padding:9px 12px;border-bottom:1px solid var(--border);text-align:center">
        <span style="font-family:'IBM Plex Sans',monospace;font-size:11px;color:var(--fg3)">${j.ipsInv ? '#'+j.ipsInv : '—'}</span>
      </td>
      ${dateCell}
      ${attachCell}
    </tr>`;
  }).join('');
}

function showVeStatus(msg, color) {
  const el = document.getElementById('veSaveStatus');
  if (!el) return;
  el.textContent = msg;
  el.style.color = color || 'var(--fg3)';
  el.style.display = 'block';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = 'none'; }, 4000);
}

function saveVeDate(input) {
  const inv = input.dataset.inv;
  if (!inv) return;
  veJobData[inv] = { ...(veJobData[inv] || {}), ipsDate: input.value };
  if (veSaveStore()) {
    showVeStatus('Date saved on this device ✓ (server storage not wired yet)', 'var(--green)');
  } else {
    showVeStatus('Could not save date (browser storage unavailable)', 'var(--red)');
  }
}

function uploadVeFile(input) {
  const inv = input.dataset.inv;
  const file = input.files[0];
  if (!file || !inv) return;

  // No server endpoint yet — hold the PDF as an object URL for this session
  // so the attach/view flow is usable end-to-end.
  const old = veSessionFiles[inv];
  if (old) URL.revokeObjectURL(old.url);
  veSessionFiles[inv] = { url: URL.createObjectURL(file), name: file.name };

  showVeStatus(`"${file.name}" attached for this session — server storage not wired yet`, 'var(--amber)');
  renderVillageJobs(); // re-render to show green checkmark
}

function openVeModal(evt, proj, inv) {
  evt.preventDefault();
  const sessionFile = veSessionFiles[inv];
  if (!sessionFile) return;
  const modal = document.getElementById('veModal');
  const frame = document.getElementById('veModalFrame');
  const title = document.getElementById('veModalTitle');
  const dl = document.getElementById('veModalDownload');
  if (!modal || !frame) return;
  frame.src = sessionFile.url;
  if (title) title.textContent = proj + ' — Sub Invoice';
  if (dl) { dl.href = sessionFile.url; dl.download = sessionFile.name || (proj + '_sub_invoice.pdf'); }
  modal.style.display = 'flex';
}

function closeVeModal() {
  const modal = document.getElementById('veModal');
  const frame = document.getElementById('veModalFrame');
  if (frame) frame.src = '';
  if (modal) modal.style.display = 'none';
}
