/* ═══════════════════════════════════════════
   JOB TRACKER — jobs grouped by QB tag,
   traffic-light aging
════════════════════════════════════════════ */

let trackerFilter = 'all';

function setTrackerFilter(f, btn) {
  trackerFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTracker();
}

function renderTracker() {
  const q = (document.getElementById('trackerSearch')?.value || '').trim().toLowerCase();
  let rows = JOBS.filter(j => {
    const mf =
      trackerFilter === 'all'    ? true :
      trackerFilter === 'FMCNA'  ? j.client === 'FMCNA' :
      trackerFilter === 'Lumen'  ? j.client === 'Lumen' :
      trackerFilter === 'red'    ? j.daysInTag >= 14 :
      trackerFilter === 'yellow' ? (j.daysInTag >= 7 && j.daysInTag < 14) : true;
    const ms = !q || j.num.toLowerCase().includes(q) ||
      j.project.toLowerCase().includes(q) || j.client.toLowerCase().includes(q) ||
      j.qbTag.toLowerCase().includes(q);
    return mf && ms;
  });

  // Stats
  const red    = rows.filter(j => j.daysInTag >= 14).length;
  const yellow = rows.filter(j => j.daysInTag >= 7 && j.daysInTag < 14).length;
  const green  = rows.filter(j => j.daysInTag < 7).length;
  document.getElementById('tkStatTotal').textContent  = rows.length;
  document.getElementById('tkStatRed').textContent    = red;
  document.getElementById('tkStatYellow').textContent = yellow;
  document.getElementById('tkStatGreen').textContent  = green;

  const countEl = document.getElementById('trackerCount');
  if (countEl) countEl.textContent = `${rows.length} job${rows.length !== 1 ? 's' : ''}`;

  // Needs Action box — the oldest red/yellow items, worst first
  const actionItems = rows.filter(j => j.daysInTag >= 7).sort((a, b) => b.daysInTag - a.daysInTag);
  const actionBox = document.getElementById('needsActionBox');
  if (actionBox) {
    if (actionItems.length === 0) {
      actionBox.innerHTML = `<div class="needs-action-box needs-action-clear">✅ Nothing over a week old — all jobs fresh.</div>`;
    } else {
      const top = actionItems.slice(0, 6);
      actionBox.innerHTML = `
        <div class="needs-action-box">
          <div class="needs-action-header">
            <span class="needs-action-icon">⚠️</span> Needs Action
            <span class="needs-action-sub">${actionItems.length} job${actionItems.length !== 1 ? 's' : ''} aging — oldest first</span>
          </div>
          <div class="needs-action-list">
            ${top.map(j => `
              <div class="needs-action-item ${j.daysInTag >= 14 ? 'age-row-red' : 'age-row-yellow'}" onclick="openJobDetail('${j.num}')">
                ${ageBadge(j.daysInTag)}
                <span class="na-proj">${j.project}</span>
                <span class="na-tag">${j.qbTag}</span>
              </div>`).join('')}
          </div>
        </div>`;
    }
  }

  // Group by QB tag
  const grouped = document.getElementById('trackerGrouped');
  if (!grouped) return;

  const usedTags = TAG_ORDER.filter(tag => rows.some(j => j.qbTag === tag));
  if (usedTags.length === 0) {
    grouped.innerHTML = `<div style="padding:32px;text-align:center;color:var(--fg3);font-size:14px">No jobs match current filter.</div>`;
    return;
  }

  grouped.innerHTML = usedTags.map(tag => {
    const tagJobs = rows.filter(j => j.qbTag === tag).sort((a, b) => b.daysInTag - a.daysInTag);
    const tagRed    = tagJobs.filter(j => j.daysInTag >= 14).length;
    const tagYellow = tagJobs.filter(j => j.daysInTag >= 7 && j.daysInTag < 14).length;
    const tagGreen  = tagJobs.filter(j => j.daysInTag < 7).length;
    return `
      <div class="tag-group" style="margin-bottom:16px">
        <div class="tag-group-header">
          <span class="tag-group-name">${tag}</span>
          <span class="tag-group-count">${tagJobs.length} job${tagJobs.length !== 1 ? 's' : ''}</span>
          <span class="tag-age-pills">
            ${tagRed    > 0 ? `<span class="age-pill age-red-pill">${tagRed} red</span>` : ''}
            ${tagYellow > 0 ? `<span class="age-pill age-yellow-pill">${tagYellow} yellow</span>` : ''}
            ${tagGreen  > 0 ? `<span class="age-pill age-green-pill">${tagGreen} green</span>` : ''}
          </span>
        </div>
        <div class="table-wrap">
          <div class="overflow-x">
            <table>
              <thead><tr>
                <th>Age</th>
                <th>PO / Inv #</th>
                <th>Project</th>
                <th>Client</th>
                <th>Type</th>
                <th style="text-align:right">Amount</th>
              </tr></thead>
              <tbody>
                ${tagJobs.map(j => `
                  <tr onclick="openJobDetail('${j.num}')">
                    <td>${ageBadge(j.daysInTag)}</td>
                    <td class="td-num">${j.num}</td>
                    <td class="td-project" style="min-width:0">${j.project}</td>
                    <td><span class="td-client ${clientClass(j.client)}">${j.client}</span></td>
                    <td class="td-type">${j.type}</td>
                    <td class="td-amount">${fmt(j.amount)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }).join('');
}
