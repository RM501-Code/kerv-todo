# Kerv To-Do – Ryan's work to-do dashboard (PWA)

Read-only dashboard on GitHub Pages (repo root, `main`). Live: https://rm501-code.github.io/kerv-todo/
Ryan never edits in the app – every add/update/complete is done by Claude in the "All Things Kerv" project.

## How it's built (same pattern as macs-aus-2027)
- `src/tasks.js` – THE task list (and the monthly reports). One object per task. Edit this for any change.
- `src/app.html` – the page template (UI, filters, cards/table view).
- `src/sw.js` – service worker template (network-first, works offline).
- `node build.mjs` – checks every task, then writes `index.html` (tasks baked in) and `sw.js`.
  Always run it and commit `src/tasks.js` + `index.html` + `sw.js` together.
- `.nojekyll` must stay – stops GitHub Pages rewriting files.

## Task fields
- `id` – next free `tN`; never reuse
- `title`, `notes` (free text, may be "")
- `stream` – microsoft-alliance, cx-translate, cx-vizz, cx-email, cx-connect, cx-suite (cross-product only), cx-consultancy, encrypted-sip, provisioning, admin, other
- `stakeholder` – kara-howard, david-groves, jules-barrow, rufus-grig, katrina-king, gareth-porter, dan-ovens, gary-muchmore, sam, cherry, braiden, taimur, jas, katie-simmons, self
- `status` – not-started, in-progress, waiting, done
- `due` – "YYYY-MM-DD" or null
- `ready` – stakeholder-ready flag, true/false
- `created` – ISO timestamp; `closed` – ISO timestamp when set to done, else null

## Monthly reports (`REPORTS` in src/tasks.js)
- Shown in their own box at the top of the app, not in the task list.
- Fields: `id`, `name`, `audience`, `dueDay` (1-28), `month` ("YYYY-MM"), `status`, `notes`.
- `status` – not-started, in-progress, nearly-there, ready, sent.
- New month: move every `month` on and reset statuses to not-started.

## Rules
- Repo is PUBLIC – keep notes free of anything confidential (customer contract values, personal data).
- No Proactive/Reactive field (deliberately dropped).
- Commit with plain git commits – no PRs/Issues.
