/* ═══════════════════════════════════════════
   APP — auth, shell, navigation, job detail
════════════════════════════════════════════ */
const IPS_BIZ_ID    = 'ips';
const IPS_APP_TOKEN = 'ips-ops';

// Per-app policy opt-out (see j2auth README, "The one per-app policy
// decision"). This is an internal ops console: merely attempting to sign in
// must not create a (:User)-[:REGISTERED_FOR]->(:Business) edge.
window.registerBusinessUser = () => {};

/* ── SCREENS ── */
function showScreen(name, loadingMsg) {
  document.getElementById('screen-loading').style.display = name === 'loading' ? 'flex' : 'none';
  document.getElementById('screen-login').style.display   = name === 'login'   ? 'flex' : 'none';
  document.getElementById('app-shell').style.display      = name === 'app'     ? 'flex' : 'none';
  if (name === 'loading' && loadingMsg) {
    document.getElementById('loading-label').textContent = loadingMsg;
  }
}

window.addEventListener('load', async () => {
  showScreen('loading', 'Checking credentials…');

  // j2AuthInit throws if the profile fetch fails (e.g. API unreachable);
  // land on the login screen instead of a stuck spinner.
  try {
    await j2AuthInit(IPS_BIZ_ID, IPS_APP_TOKEN);
  } catch (e) {
    console.warn('Auth init failed:', e);
  }

  if (isAuthenticated && hasOpsAccess()) {
    enterApp();
  } else {
    showScreen('login');
  }
});

/* ── LOGIN FLOW (same pattern as the main dashboard) ── */
function formatPhone(input) {
  let digits = input.value.replace(/\D/g, '');
  if (digits.startsWith('1')) digits = digits.slice(1);
  digits = digits.slice(0, 10);

  let formatted = '';
  if (digits.length === 0) {
    formatted = '';
  } else if (digits.length <= 3) {
    formatted = `+1 (${digits}`;
  } else if (digits.length <= 6) {
    formatted = `+1 (${digits.slice(0,3)}) ${digits.slice(3)}`;
  } else {
    formatted = `+1 (${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  }

  input.value = formatted;
}

function sendOTP() {
  clearLoginError();
  const phone = document.getElementById('phone-input').value.trim();
  if (!phone) { document.getElementById('phone-input').focus(); return; }

  const btn = document.getElementById('btn-send-otp');
  btn.disabled = true;
  btn.textContent = 'SENDING…';

  requestAuthenticationCode(phone, IPS_BIZ_ID).then(sent => {
    btn.disabled = false;
    btn.textContent = 'Send Verification Code';
    if (!sent) {
      showLoginError(authError || 'Could not send verification code. Please try again.');
      return;
    }
    document.getElementById('login-step1').style.display = 'none';
    document.getElementById('btn-send-otp').style.display = 'none';
    document.getElementById('login-step2').style.display = 'block';
    document.getElementById('btn-verify-otp').classList.remove('hidden');
    document.getElementById('otp-hint').textContent = `Code sent to ${phone}. Check your texts.`;
    document.getElementById('otp0').focus();
    startOtpListener();
  });
}

function otpNext(idx) {
  const val = document.getElementById('otp' + idx).value;
  if (val.length === 1 && idx < 3) {
    document.getElementById('otp' + (idx + 1)).focus();
  }
  const allFilled = [0,1,2,3].every(i => document.getElementById('otp' + i).value.length === 1);
  if (allFilled) verifyOTP();
}

function otpBack(event, idx) {
  if (event.key === 'Backspace' && !document.getElementById('otp' + idx).value && idx > 0) {
    document.getElementById('otp' + (idx - 1)).focus();
  }
}

/* ── SMS CODE AUTOFILL (WebOTP) ──
   Two mechanisms, not one. iOS fills the code from autocomplete="one-time-code"
   on #otp0 and needs no script. Chrome on Android ignores that attribute and
   needs this API, plus an SMS whose LAST line is "@<host> #<code>" — /auth/
   appends that from the request's Origin. Both are best-effort; typing the
   code always works. Keep in step with the canonical copy in j2auth. */
let otpAbort = null;

function startOtpListener() {
  if (!('OTPCredential' in window)) return;   // iOS, desktop — silent no-op
  stopOtpListener();                          // never leave two outstanding
  otpAbort = new AbortController();
  navigator.credentials
    .get({ otp: { transport: ['sms'] }, signal: otpAbort.signal })
    .then(otp => {
      if (!otp || !otp.code) return;
      const digits = String(otp.code).replace(/\D/g, '').slice(0, 4);
      digits.split('').forEach((d, i) => { document.getElementById('otp' + i).value = d; });
      if (digits.length === 4) {
        verifyOTP();
      } else if (digits.length > 0) {
        document.getElementById('otp' + digits.length).focus();
      }
    })
    .catch(() => { /* aborted, dismissed, or unsupported — never fatal */ });
}

function stopOtpListener() {
  if (otpAbort) { otpAbort.abort(); otpAbort = null; }
}

async function verifyOTP() {
  stopOtpListener();
  const btn = document.getElementById('btn-verify-otp');
  btn.disabled = true;
  btn.textContent = 'VERIFYING…';

  const code = [0,1,2,3].map(i => document.getElementById('otp' + i).value).join('');
  const ok = await verifyAuthenticationCode(code);

  btn.disabled = false;
  btn.textContent = 'Verify & Sign In';

  if (!ok) {
    [0,1,2,3].forEach(i => { document.getElementById('otp' + i).value = ''; });
    document.getElementById('otp0').focus();
    showLoginError(authError || 'Incorrect code. Please try again.');
    return;
  }

  if (!hasOpsAccess()) {
    showScreen('login');
    showLoginError('Your account does not have ops access. Contact your administrator.');
    return;
  }

  enterApp();
}

// Ops is staff-only: admin role required. 'customer' deliberately does NOT
// get in here — that's the difference from the customer-facing dashboard.
function hasOpsAccess() {
  const roles = userProfile?.biz_roles || [];
  return roles.includes('admin');
}

async function enterApp() {
  const name = userProfile?.user?.name || userProfile?.user?.mobile || '';
  document.getElementById('topnav-username').textContent = name;

  const chip = document.getElementById('todayChip');
  if (chip) chip.textContent = new Date().toLocaleDateString('en-US',
    { month: 'short', day: 'numeric', year: 'numeric' });

  showScreen('app');

  // Live data first (scripts/live.js): on success it swaps the data.js
  // placeholder arrays in place; on any failure the placeholders stay and
  // the banner says so. Either way the renders below see a full dataset.
  await fetchOpsDataset();

  // Initial render (same boot order as the prototype)
  navigate('overview', false);
  history.replaceState({ page: 'overview' }, '', '?page=overview');
  renderOverview();
  renderTracker();
  initExecution();
}

function showLoginError(msg) {
  const el = document.getElementById('login-error');
  el.textContent = msg;
  el.classList.remove('hidden');
}

function clearLoginError() {
  document.getElementById('login-error').classList.add('hidden');
}

async function signOut() {
  stopOtpListener();
  await j2SignOut();

  showScreen('login');
  document.getElementById('login-step1').style.display = '';
  document.getElementById('btn-send-otp').style.display = '';
  document.getElementById('login-step2').style.display = 'none';
  document.getElementById('btn-verify-otp').classList.add('hidden');
  document.getElementById('phone-input').value = '';
  [0,1,2,3].forEach(i => document.getElementById('otp' + i).value = '');
  history.replaceState({}, '', location.pathname);
}

/* ── SHARED HELPERS ── */
function fmt(n) {
  if (!n) return '—';
  return '$' + n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}
function ageBadge(days) {
  if (days < 7)  return `<span class="age-badge age-green">${days}d</span>`;
  if (days < 14) return `<span class="age-badge age-yellow">${days}d</span>`;
  return `<span class="age-badge age-red">${days}d</span>`;
}
function clientClass(c) {
  if (c === 'FMCNA') return 'fmcna';
  if (c === 'Lumen') return 'lumen';
  return 'other';
}
function statusBadge(tag) {
  // Map QB tag to a visual badge
  const tagMap = {
    'P.O. to SP':                     ['needs-po','P.O. to SP'],
    'SP Complete':                     ['sp-complete','SP Complete'],
    'Invoice Needs Adjusted':          ['overdue','Inv. Needs Adjusted'],
    'Project':                         ['open','Project'],
    'Waiting on Parts':                ['scheduled','Waiting on Parts'],
    'Portable On-Site':                ['in-progress','Portable On-Site'],
    'Portable Electrician':            ['in-progress','Portable Elec.'],
    'Monthly PM':                      ['complete','Monthly PM'],
    'Multi Visit':                     ['open','Multi Visit'],
    'Pre-built Invoice not complete':  ['needs-po','Pre-built Inv.'],
    'SP Invoice':                      ['sp-complete','SP Invoice'],
  };
  const [cls, label] = tagMap[tag] || ['open', tag];
  return `<span class="badge ${cls}"><span class="badge-dot"></span>${label}</span>`;
}

/* ── NAVIGATION ── */
let currentPage = '';
let prevPage = 'tracker';
let currentDetailJob = null;

function navigate(tab, push = true) {
  if (tab === currentPage) return;
  if (currentPage && currentPage !== 'detail') prevPage = currentPage;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const pageEl = document.getElementById('page-' + tab);
  if (!pageEl) return;
  pageEl.classList.add('active');
  const navEl = document.getElementById('nav-' + tab);
  if (navEl) navEl.classList.add('active');
  currentPage = tab;
  window.scrollTo(0, 0);
  if (tab === 'areas') renderAreas();
  if (tab === 'execution') { renderMonthTabs(); renderMonthDetail(); renderPipelineExec(); }
  if (tab === 'village') initVillage();
  if (tab === 'workboard') renderWorkboard();

  if (push && tab !== 'detail') {
    history.pushState({ page: tab }, '', '?page=' + tab);
  }
}

window.addEventListener('popstate', (e) => {
  const state = e.state || { page: 'overview' };
  if (state.page === 'detail' && state.job) {
    openJobDetail(state.job, false);
  } else {
    currentPage = '';           // force re-apply
    navigate(state.page, false);
  }
});

function openJobDetail(num, push = true) {
  const job = JOBS.find(j => j.num === num);
  if (!job) return;
  currentDetailJob = job;
  document.getElementById('detailTitle').textContent = job.project;
  document.getElementById('detailAddr').textContent = job.addr;
  document.getElementById('detailBack').textContent = `← Back to ${
    prevPage === 'tracker' ? 'Job Tracker' :
    prevPage === 'areas' ? 'Areas' :
    prevPage === 'schedule' ? 'Schedule' :
    prevPage === 'execution' ? 'Execution' :
    prevPage === 'workboard' ? 'Workboard' : 'Overview'}`;

  document.getElementById('detailBadges').innerHTML =
    statusBadge(job.qbTag) +
    ageBadge(job.daysInTag) +
    `<span class="badge" style="background:var(--accent-dim);color:var(--accent)">${job.client}</span>` +
    `<span class="badge" style="background:var(--slate-dim);color:var(--slate)">${job.type}</span>`;

  document.getElementById('detailPanels').innerHTML = `
    <div class="info-panel">
      <div class="info-panel-head">Job Info</div>
      <div class="info-panel-body">
        <div class="info-row"><span class="info-key">Number</span><span class="info-val">${job.num}</span></div>
        <div class="info-row"><span class="info-key">Client</span><span class="info-val">${job.client}</span></div>
        <div class="info-row"><span class="info-key">QB Tag</span><span class="info-val">${job.qbTag}</span></div>
        <div class="info-row"><span class="info-key">Tag Age</span><span class="info-val">${ageBadge(job.daysInTag)} in current tag</span></div>
        <div class="info-row"><span class="info-key">Amount</span><span class="info-val" style="color:var(--accent);font-weight:700">${fmt(job.amount)}</span></div>
      </div>
    </div>
    <div class="info-panel">
      <div class="info-panel-head">Site Details</div>
      <div class="info-panel-body">
        <div class="info-row"><span class="info-key">Address</span><span class="info-val" style="font-size:12px">${job.addr || '—'}</span></div>
        <div class="info-row"><span class="info-key">Tech</span><span class="info-val">${job.tech || '—'}</span></div>
        ${job.po ? `<div class="info-row"><span class="info-key">PO #</span><span class="info-val">${job.po}</span></div>` : ''}
      </div>
    </div>
    <div class="info-panel">
      <div class="info-panel-head">Notes</div>
      <div class="info-panel-body">
        <div style="font-size:13px;color:var(--fg2);line-height:1.6">${job.notes || 'No notes.'}</div>
      </div>
    </div>
  `;

  const tl = [
    {dot: 'var(--accent)', event: `Tag: ${job.qbTag}`, detail: `${job.daysInTag} days in this tag`, when: 'Current'},
    {dot: 'var(--fg3)', event: 'Work Completed / SP Assigned', detail: `Tech: ${job.tech || '—'}`, when: 'Service date'},
    {dot: 'var(--fg3)', event: 'Job Created in QB', detail: `${job.type} — ${job.num}`, when: job.txnDate || 'Entry date'},
  ];
  document.getElementById('detailTimeline').innerHTML = tl.map((t, i) => `
    <div class="timeline-item">
      <div class="timeline-dot-col">
        <div class="timeline-dot" style="background:${t.dot}"></div>
        ${i < tl.length - 1 ? '<div class="timeline-line"></div>' : ''}
      </div>
      <div class="timeline-content">
        <div class="timeline-event">${t.event}</div>
        <div class="timeline-detail">${t.detail}</div>
        <div class="timeline-when">${t.when}</div>
      </div>
    </div>
  `).join('');

  navigate('detail', false);
  if (push) history.pushState({ page: 'detail', job: num }, '', '?page=detail&job=' + encodeURIComponent(num));
}

function closeDetail() {
  navigate(prevPage);
}
