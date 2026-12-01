# Kerv To-Do

Ryan's portfolio to-do dashboard. Read-only web app hosted on GitHub Pages — tasks live as GitHub Issues in this repo and are added, updated and completed by asking Claude in the "All Things Kerv" project.

## How a task is encoded as an issue

- **Title** — the task
- **Body** — notes
- **Open/closed** — open = not done, closed = Done
- Labels:
  - `stream:<key>` — one of `microsoft-alliance`, `cx-translate`, `cx-vizz`, `cx-email`, `cx-connect`, `cx-suite` (cross-product CX Suite work only, not a catch-all for one product), `cx-consultancy`, `encrypted-sip`, `provisioning`, `admin`, `other` (default `other`)
  - `stakeholder:<key>` — one of `kara-howard`, `david-groves`, `jules-barrow`, `rufus-grig`, `katrina-king`, `gareth-porter`, `dan-ovens`, `gary-muchmore`, `sam`, `cherry`, `braiden`, `taimur`, `jas`, `katie-simmons`, `self` (default `self`)
  - `status:<key>` — one of `not-started`, `in-progress`, `waiting` (ignored once closed, which always means Done)
  - `due:YYYY-MM-DD` — optional due date
  - `ready:yes` — optional stakeholder-ready flag

The app polls the public GitHub Issues API client-side — no backend, no auth, nothing to deploy beyond the static files.
