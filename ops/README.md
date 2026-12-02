# Badger Vision Ops — ops.invictapowerservices.com

Internal, staff-only operations dashboard for Invicta Power Services.
Structure ported from the "OPS Ops Dashboard" prototype artifact; styling
reconciled with the customer-facing Badger Vision dashboard one directory up.
Same stack: static files, no build step, SMS auth via the shared `j2auth.js`.

## Pages

- **Overview** — KPI tiles, monthly goal bar, jobs by client, status breakdown, activity feed
- **Schedule** — week dispatch list, mini month calendar, techs on-call
- **Job Tracker** — jobs grouped by QuickBooks tag with red/yellow/green tag-age aging and a Needs Action callout
- **Execution** — YTD + monthly revenue goals, active-work metrics, per-month invoice breakdown, invoicing pipeline (Needs Invoice / Client Action columns)
- **Areas** — area-manager cards plus weekly/monthly recap views
- **Billage** — sub-contractor reconciliation (sub cost → billed → profit/markup), per-row IPS date + sub-invoice attach
- **Workboard** — PO chase tracker grouped by client contact, plus a No-Contact-Assigned bucket
- **Job detail** — navy header, info panels, QB-tag timeline

## File layout

- `index.html` — all page markup (single-page app, one `.page` div per tab)
- `styles/base.css` — design tokens (site palette), reset, loading/login screens
- `styles/ops.css` — dashboard components (ported from the prototype, recolored)
- `scripts/data.js` — ALL PLACEHOLDER demo data (jobs, managers, monthly, billage, workboard)
- `scripts/app.js` — auth, screens, nav (with history/back support), shared helpers, job detail
- `scripts/tracker.js` / `areas.js` / `execution.js` / `billage.js` / `workboard.js` — one renderer per page

## Access

Admin role only (`hasOpsAccess()` in `scripts/app.js`). The `customer` role,
which gets into the main dashboard, deliberately does not get in here. App
token is `ips-ops`, business id `ips`, and `registerBusinessUser` is overridden
to a no-op per the j2auth per-app policy.

## Data

Two sources, one set of shapes:

- **Live**: after sign-in, `scripts/live.js` fetches `/ips/ops/dataset` from
  the API (admin-gated; served from the server's QBO graph mirror — see
  v2-server's `QBO.md`) and swaps the contents of the `data.js` arrays in
  place, so every renderer works unchanged. The banner shows the last QBO
  sync time plus a "Sync from QuickBooks" button (`POST /ips/ops/sync`,
  server rate-limited).
- **Fallback**: if the fetch fails (API down, not admin, QBO not connected)
  the `scripts/data.js` placeholder arrays stay and the banner says so.

Overview + Execution goal cards render from the dataset's `summary`;
Tracker/pipeline group by live Job Status values. `daysInTag` is days in the
current Job Status as observed by the server's sync (QBO keeps no history),
so it accrues from first sync. Still placeholder: Schedule, Areas, Billage's
sub-cost side (needs Bills mirrored), Workboard, and the Execution
"active work" metrics row.

`ops/sample data/` holds real QBO exports and is gitignored — committing it
would publish financials on the public Pages site.

Billage per-row persistence: IPS dates save to `localStorage` (this browser
only) and attached sub-invoice PDFs are held as object URLs for the session
only, until a server endpoint exists — `saveVeDate()` / `uploadVeFile()` in
`scripts/billage.js` are the two functions to swap.

`local.json` points j2auth at a local API server for development; it is absent
in production. Serve this directory with any static server, e.g.:

    python3 -m http.server 8080

## Deploying at ops.invictapowerservices.com

GitHub Pages serves ONE custom domain per repository, and the badgervision
repo already owns badgervision.invictapowerservices.com. So this directory is
fully self-contained (own `CNAME`, own copy of `j2auth.js`, logo, styles) and
deploys by becoming its own repository:

1. Create a new GitHub repo (e.g. `BadJupiter/badgervision-ops`) and push the
   CONTENTS of this directory as its root.
2. Repo Settings → Pages → deploy from the default branch, root. The `CNAME`
   file here already names `ops.invictapowerservices.com`.
3. DNS: add a CNAME record `ops` → `badjupiter.github.io` on
   invictapowerservices.com (same as the existing `badgervision` record).
4. Once it's split out, delete this directory from the badgervision repo so
   there's one copy.

`j2auth.js` is a copy of the canonical file (github.com/BadJupiter/j2auth) —
sync it from there, never edit it in place.

## Notes vs. the prototype

- The prototype's orphaned standalone pipeline page was folded into Execution
  (that's where its `…Exec` element ids pointed); its `openDetail()` calls were
  fixed to `openJobDetail()`.
- Schedule cards now reference job numbers that exist in `JOBS`, so clicking
  them opens the detail page.
- The Job Tracker "Needs Action" box (markup + styles existed in the prototype
  but it was never rendered) now lists the oldest aging jobs.
- Billage persistence adapted as described above (the prototype used claude.ai
  artifact storage).
