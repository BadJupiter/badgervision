/* ═══════════════════════════════════════════
   WORKBOARD — PO chase tracker, grouped by
   client contact
════════════════════════════════════════════ */

var wbCollapsed = {};
var wbClient = 'all';

function setWbClient(c) {
  wbClient = c;
  document.querySelectorAll('.wb-tab').forEach(el => el.classList.remove('wb-tab-active'));
  document.getElementById('wb-tab-' + c).classList.add('wb-tab-active');
  renderWorkboard();
}

function toggleWbGroup(contact) {
  wbCollapsed[contact] = !wbCollapsed[contact];
  renderWorkboard();
}

function renderWorkboard() {
  const q = (document.getElementById('wb-search') || {value:''}).value.toLowerCase();
  const fmt$ = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});

  // filter + render contact groups
  let grandTotal = 0;
  let groupsHtml = '';

  WORKBOARD.forEach(g => {
    if (wbClient !== 'all' && g.client !== wbClient) return;
    const sites = g.sites.filter(s =>
      !q || s.site.toLowerCase().includes(q) || g.contact.toLowerCase().includes(q) ||
      s.inv.includes(q) || s.memo.toLowerCase().includes(q)
    );
    if (!sites.length) return;

    const groupTotal = sites.reduce((sum, s) => sum + s.amount, 0);
    grandTotal += groupTotal;
    const collapsed = wbCollapsed[g.contact];
    const initials = g.contact.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();

    groupsHtml += `
      <div class="wb-card" style="margin-bottom:12px;background:var(--surface);border:1px solid var(--border);border-radius:10px;overflow:hidden">
        <div class="wb-card-hdr" onclick="toggleWbGroup('${g.contact.replace(/'/g,"\\'")}')">
          <div style="display:flex;align-items:center;gap:10px">
            <div style="width:34px;height:34px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${initials}</div>
            <div>
              <div style="font-weight:700;font-size:14px;color:var(--fg)">${g.contact}</div>
              <div style="font-size:12px;color:var(--fg3)">${g.client} &nbsp;·&nbsp; ${sites.length} site${sites.length>1?'s':''}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <div style="font-weight:700;color:var(--accent);font-size:14px">${fmt$(groupTotal)}</div>
            <div style="color:var(--fg3);font-size:16px;line-height:1">${collapsed ? '▶' : '▼'}</div>
          </div>
        </div>
        ${collapsed ? '' : `
        <div>
          ${sites.map((s, i) => `
            <div style="display:flex;align-items:flex-start;gap:12px;padding:10px 16px;border-top:1px solid var(--border);${i%2===0?'background:var(--surface)':'background:var(--surface2)'}">
              <div style="flex:1;min-width:0">
                <div style="font-weight:600;font-size:13px;color:var(--fg);margin-bottom:2px">${s.site}</div>
                <div style="font-size:12px;color:var(--fg3)">INV #${s.inv} &nbsp;·&nbsp; ${s.memo}</div>
              </div>
              <div style="font-weight:700;color:var(--accent);font-size:13px;white-space:nowrap;flex-shrink:0">${fmt$(s.amount)}</div>
            </div>
          `).join('')}
        </div>`}
      </div>`;
  });

  document.getElementById('wb-groups').innerHTML = groupsHtml || '<div style="color:var(--fg3);padding:24px;text-align:center">No results</div>';

  // no-contact section
  const ncSites = WORKBOARD_NO_CONTACT.filter(s =>
    (wbClient === 'all' || s.client === wbClient) &&
    (!q || s.site.toLowerCase().includes(q) || s.inv.includes(q) || s.memo.toLowerCase().includes(q))
  );

  let ncHtml = '';
  if (ncSites.length) {
    const ncTotal = ncSites.reduce((sum, s) => sum + s.amount, 0);
    grandTotal += ncTotal;
    ncHtml = `
      <div style="border:2px dashed var(--demo-border);border-radius:10px;overflow:hidden;background:var(--surface)">
        <div style="padding:12px 16px;background:var(--demo-bg);display:flex;align-items:center;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:16px">⚠️</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:var(--demo-fg)">No Contact Assigned</div>
              <div style="font-size:12px;color:#b45309">${ncSites.length} site${ncSites.length>1?'s':''} need contact assignment</div>
            </div>
          </div>
          <div style="font-weight:700;color:var(--amber);font-size:14px">${fmt$(ncTotal)}</div>
        </div>
        ${ncSites.map((s, i) => `
          <div style="display:flex;align-items:flex-start;gap:12px;padding:10px 16px;border-top:1px solid #fde68a;${i%2===0?'':'background:var(--surface2)'}">
            <div style="flex:1;min-width:0">
              <div style="font-weight:600;font-size:13px;color:var(--fg);margin-bottom:2px">${s.site}</div>
              <div style="font-size:12px;color:var(--fg3)">INV #${s.inv} &nbsp;·&nbsp; ${s.memo}</div>
            </div>
            <div style="font-weight:700;color:var(--amber);font-size:13px;white-space:nowrap;flex-shrink:0">${fmt$(s.amount)}</div>
          </div>
        `).join('')}
      </div>`;
  }

  document.getElementById('wb-no-contact').innerHTML = ncHtml;

  const totalEl = document.getElementById('wb-total');
  if (totalEl) totalEl.textContent = 'Total: ' + fmt$(grandTotal);
}
