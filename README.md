# Kerv To-Do

Ryan's portfolio to-do dashboard. Read-only web app hosted on GitHub Pages — tasks live in `tasks.json` in this repo and are added, updated and completed by asking Claude in the "All Things Kerv" project (Claude edits the file and commits/pushes the change).

## Task shape (`tasks.json`)

A JSON array of objects:

```json
{
  "id": "t8",
  "title": "Task title",
  "stream": "cx-vizz",
  "stakeholder": "kara-howard",
  "status": "not-started",
  "due": "2026-12-10",
  "ready": false,
  "notes": "Free text context.",
  "createdAt": "2026-12-01T15:00:00Z",
  "closedAt": null
}
```

- `id` — unique string, anything stable (e.g. `t8`, next free number)
- `stream` — one of `microsoft-alliance`, `cx-translate`, `cx-vizz`, `cx-email`, `cx-connect`, `cx-suite` (cross-product CX Suite work only, not a catch-all for one product), `cx-consultancy`, `encrypted-sip`, `provisioning`, `admin`, `other` (default `other`)
- `stakeholder` — one of `kara-howard`, `david-groves`, `jules-barrow`, `rufus-grig`, `katrina-king`, `gareth-porter`, `dan-ovens`, `gary-muchmore`, `sam`, `cherry`, `braiden`, `taimur`, `jas`, `katie-simmons`, `self` (default `self`)
- `status` — `not-started`, `in-progress`, `waiting`, or `done` (`done` is the only state treated as complete — set `closedAt` to an ISO timestamp when moving a task to `done`, for the "completed this week" stat)
- `due` — `"YYYY-MM-DD"` or `null`
- `ready` — stakeholder-ready flag, `true`/`false`
- `notes` — free text, optional

The app fetches `tasks.json` client-side on load — no backend, no auth, no GitHub API calls. Nothing in the deployed page can write back to the file; every change is a plain git commit made by Claude.
