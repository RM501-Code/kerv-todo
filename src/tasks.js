// Kerv To-Do — the task list and monthly reports. Edit this file, then run: node build.mjs
// See CLAUDE.md for allowed values.

// Recurring monthly reports. At the start of each month, move `month` on and reset every status to not-started.
export const REPORTS = [
  {
    "id": "r-msft",
    "name": "Microsoft Alliance",
    "audience": "Board",
    "dueDay": 12,
    "month": "2026-12",
    "status": "not-started",
    "notes": ""
  },

  {
    "id": "r-pm",
    "name": "Product Management",
    "audience": "Kara",
    "dueDay": 12,
    "month": "2026-12",
    "status": "not-started",
    "notes": ""
  },

  {
    "id": "r-cxs",
    "name": "CX Suite",
    "audience": "David / Rufus",
    "dueDay": 13,
    "month": "2026-12",
    "status": "not-started",
    "notes": "Use the So What / Now What format once the template is built."
  },

  {
    "id": "r-cxp",
    "name": "CX Suite Performance",
    "audience": "Jules / Rufus",
    "dueDay": 17,
    "month": "2026-12",
    "status": "not-started",
    "notes": ""
  }
];

export const TASKS = [
  {
    "id": "t1",
    "title": "Build So What / Now What template",
    "stream": "cx-suite",
    "stakeholder": "kara-howard",
    "status": "in-progress",
    "due": "2026-12-08",
    "ready": false,
    "notes": "Rework the CX Suite monthly report so each section goes Data → So What → Now What, instead of just listing numbers (Kara's feedback).\n\nIt also needs to work as a template the rest of the team can reuse: an Excel data/summary layer plus a matching PowerPoint.\n\nNext step: agree with the team which metrics each product needs.",
    "created": "2026-12-01T14:52:57Z",
    "closed": null
  },

  {
    "id": "t2",
    "title": "Prep for 2b review meeting with Kara",
    "stream": "admin",
    "stakeholder": "kara-howard",
    "status": "not-started",
    "due": "2026-12-10",
    "ready": false,
    "notes": "Get ready for the Level 2b review conversation with Kara.\n\nThe review is mid-December. 10 Dec is my own target, not a deadline from Kara.",
    "created": "2026-12-01T14:58:00Z",
    "closed": null
  },

  {
    "id": "t3",
    "title": "MSFT OSOT tracker",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2027-01-12",
    "ready": false,
    "notes": "One tracker to plan Microsoft specialisation work up to July 2027, with Frontier as the priority (agreed on the 25 Nov exec call).\n\nSheets: all 4 specialisations together, an audit breakdown for each plus the Frontier audit, exam/skill overlap, renewals, and an exec summary.\n\nPurpose: show what people and time are needed, when, who can do it, and where MD approval is needed to pull people off customer work.",
    "created": "2026-12-01T14:58:30Z",
    "closed": null
  },

  {
    "id": "t4",
    "title": "CX Vizz sales calc",
    "stream": "cx-vizz",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2026-12-31",
    "ready": false,
    "notes": "Build the CX Vizz sales calc: hosting cost tiers, RRP, margin floor, and a margin check for sales to use.\n\nChecking it against real customers is a separate task.",
    "created": "2026-12-01T14:58:45Z",
    "closed": null
  },

  {
    "id": "t5",
    "title": "David Groves sign-off: CX Vizz breakeven margin floor",
    "stream": "cx-vizz",
    "stakeholder": "david-groves",
    "status": "not-started",
    "due": null,
    "ready": false,
    "notes": "Confirm with David that breakeven is OK as the lowest margin we'll go to on CX Vizz.\n\nReason: a low CX Vizz price can help win deals for other products.",
    "created": "2026-12-01T14:59:00Z",
    "closed": null
  },

  {
    "id": "t6",
    "title": "CX Translate sales calc",
    "stream": "cx-translate",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2026-12-31",
    "ready": false,
    "notes": "Build the CX Translate sales calc using the same structure as CX Vizz: hosting cost tiers, RRP, margin floor, and a margin check for sales to use.",
    "created": "2026-12-01T14:59:15Z",
    "closed": null
  },

  {
    "id": "t7",
    "title": "CX Vizz Report Writing Service",
    "stream": "cx-vizz",
    "stakeholder": "david-groves",
    "status": "waiting",
    "due": null,
    "ready": false,
    "notes": "On hold. David Groves is building the business case, and the Dev team are checking whether it's feasible.",
    "created": "2026-12-01T14:59:30Z",
    "closed": null
  },

  {
    "id": "t8",
    "title": "CX Vizz customer margin breakdown",
    "stream": "cx-vizz",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2027-01-31",
    "ready": false,
    "notes": "Run 2–3 real CX Vizz customers through the sales calc to show the margin on each and confirm the cost logic holds up outside test cases.",
    "created": "2026-12-01T16:04:33Z",
    "closed": null
  },

  {
    "id": "t9",
    "title": "CX Translate customer margin breakdown",
    "stream": "cx-translate",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2027-01-31",
    "ready": false,
    "notes": "Run real CX Translate customers through the sales calc to show the margin on each and confirm the cost logic holds up outside test cases.",
    "created": "2026-12-01T16:04:33Z",
    "closed": null
  },

  {
    "id": "t10",
    "title": "CX Suite opportunity tracking",
    "stream": "cx-suite",
    "stakeholder": "jas",
    "status": "not-started",
    "due": null,
    "ready": false,
    "notes": "Set up tracking of CX Suite sales opportunities with Jas (Marketing).\n\nLast update: meeting with Jas was booked for Thu 12 Nov. Add the outcome here.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t11",
    "title": "CX Suite one-page stat pack",
    "stream": "cx-suite",
    "stakeholder": "self",
    "status": "not-started",
    "due": null,
    "ready": false,
    "notes": "Nice to have. One slide showing revenue, margin, customer split and pipeline across CX Suite.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t12",
    "title": "CX Translate Voice collateral",
    "stream": "cx-translate",
    "stakeholder": "self",
    "status": "not-started",
    "due": null,
    "ready": false,
    "notes": "Sales collateral for CX Translate Voice now that billing is ready: service description, 2-page overview, sales deck, price list (anything else?).",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t13",
    "title": "Security exam (Heiko)",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "waiting",
    "due": null,
    "ready": false,
    "notes": "Heiko is taking the Security exam but hasn't confirmed a date. Chase him in December.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t14",
    "title": "RD Trading (F & SC): follow up with Microsoft",
    "stream": "microsoft-alliance",
    "stakeholder": "dan-ovens",
    "status": "not-started",
    "due": null,
    "ready": false,
    "notes": "Microsoft have said no so far. Follow up with them to see if there's any way forward.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t15",
    "title": "Copilot audit",
    "stream": "microsoft-alliance",
    "stakeholder": "rufus-grig",
    "status": "in-progress",
    "due": null,
    "ready": false,
    "notes": "Four strands (status as of mid-Nov):\n• Prereq exams (2): one person taking theirs 13 Nov, chase the other.\n• Evidence: red. See the Copilot tracker for full details.\n• Microsoft Learn modules (2): Stephen to complete.\n• Escalation to Rufus / Jane / Stu: waiting on Rufus's response.\n\nCopilot is also one of the Frontier specialisations, so this feeds the OSOT tracker.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t16",
    "title": "Frontier: choose AI Apps or AI Platform, then organise its audit",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "not-started",
    "due": null,
    "ready": false,
    "notes": "Pick which of AI Apps / AI Platform to go for, then organise the audit. Do this after the Copilot audit.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t17",
    "title": "Frontier: Data Security and Identity & Access Management",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "waiting",
    "due": null,
    "ready": false,
    "notes": "Both red. Spoken to KCC about existing performance (Abdullah). Waiting on what that shows.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  }
];
