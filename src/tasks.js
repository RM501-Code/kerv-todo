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
    "due": "2026-12-31",
    "ready": false,
    "notes": "Set up a way to track CX Suite sales opportunities (CX Vizz, CX Email, CX Connect, CX Translate) with Jas in Marketing, so pipeline is visible for reporting.\n\nIt also feeds the pipeline figure in the one-page stat pack and the monthly CX Suite reports.\n\nLast update: meeting with Jas was booked for Thu 12 Nov. Add the outcome here.",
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
    "notes": "Nice to have, no deadline. One slide summarising CX Suite at a glance: revenue, margin, customer split and pipeline.\n\nUseful for dropping into the monthly CX Suite reports or exec decks without rebuilding the numbers each time.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t12",
    "title": "CX Translate Voice collateral",
    "stream": "cx-translate",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2026-12-31",
    "ready": false,
    "notes": "CX Translate Voice is ready to sell: billing is sorted (bills per minute, and Billing can work from the spreadsheet). Sales now need material to sell it with.\n\nNeeded: service description, 2-page overview, sales deck, price list (anything else?).",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t13",
    "title": "Security exam (Heiko)",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "waiting",
    "due": "2026-12-01",
    "ready": false,
    "notes": "ASAP. Heiko is taking the Security exam but hasn't confirmed a date. Chase him for one.\n\nThe exam is needed for a Microsoft specialisation, so a date is needed to plan it into the OSOT tracker.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t15",
    "title": "Frontier – Copilot",
    "stream": "microsoft-alliance",
    "stakeholder": "rufus-grig",
    "status": "in-progress",
    "due": "2027-06-30",
    "ready": false,
    "notes": "Target: Kerv FYQ1 (Apr–Jun 2027), so due by 30 Jun.\n\nThe Copilot specialisation audit, one of the four parts of Frontier. Stephen Connor owns the audit overall; I track progress and chase.\n\nStatus as of mid-Nov:\n• Prereq exams (2): one person taking theirs 13 Nov, chase the other.\n• Evidence: red. See the Copilot audit tracker for full details.\n• Microsoft Learn modules (2): Stephen to complete.\n• Escalation to Rufus / Jane / Stu: waiting on Rufus's response.\n\nFrontier is the priority Microsoft specialisation for the rest of Microsoft's FY (to July 2027), agreed on the 25 Nov exec call. It's made up of four specialisations: Copilot, AI Apps/Platform, Data Security, and Identity & Access Management. All four are planned in the OSOT tracker.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t16",
    "title": "Frontier – AI Apps/Platform",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2027-01-29",
    "ready": false,
    "notes": "Decide whether to go for AI Apps or AI Platform, then organise that audit. Start after the Copilot audit.\n\nTo decide: which one we're closer to on performance and skilling, and who can be freed from customer work for it (may need MD approval).\n\nFrontier is the priority Microsoft specialisation for the rest of Microsoft's FY (to July 2027), agreed on the 25 Nov exec call. It's made up of four specialisations: Copilot, AI Apps/Platform, Data Security, and Identity & Access Management. All four are planned in the OSOT tracker.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t17",
    "title": "Frontier – Data Security",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "waiting",
    "due": "2027-06-30",
    "ready": false,
    "notes": "Target: Kerv FYQ1 (Apr–Jun 2027), so due by 30 Jun.\n\nRed. Spoken to KCC about existing performance (Abdullah). Waiting to see if current customer work counts towards the requirements.\n\nFrontier is the priority Microsoft specialisation for the rest of Microsoft's FY (to July 2027), agreed on the 25 Nov exec call. It's made up of four specialisations: Copilot, AI Apps/Platform, Data Security, and Identity & Access Management. All four are planned in the OSOT tracker.",
    "created": "2026-12-01T16:08:15Z",
    "closed": null
  },

  {
    "id": "t18",
    "title": "Frontier – Identity & Access Management",
    "stream": "microsoft-alliance",
    "stakeholder": "self",
    "status": "waiting",
    "due": "2027-06-30",
    "ready": false,
    "notes": "Target: Kerv FYQ1 (Apr–Jun 2027), so due by 30 Jun.\n\nRed. Spoken to KCC about existing performance (Abdullah). Waiting to see if current customer work counts towards the requirements.\n\nFrontier is the priority Microsoft specialisation for the rest of Microsoft's FY (to July 2027), agreed on the 25 Nov exec call. It's made up of four specialisations: Copilot, AI Apps/Platform, Data Security, and Identity & Access Management. All four are planned in the OSOT tracker.",
    "created": "2026-12-01T16:13:09Z",
    "closed": null
  },

  {
    "id": "t19",
    "title": "CX Translate Voice – business case one-pager",
    "stream": "cx-translate",
    "stakeholder": "kara-howard",
    "status": "not-started",
    "due": "2026-12-31",
    "ready": false,
    "notes": "A one-page business case for CX Translate Voice.\n\nRelated: the Voice sales collateral (due 31 Dec) and the CX Translate sales calc (due 31 Dec).",
    "created": "2026-12-01T16:53:55Z",
    "closed": null
  },

  {
    "id": "t20",
    "title": "CXT Voice in NPI Hub",
    "stream": "cx-translate",
    "stakeholder": "self",
    "status": "waiting",
    "due": null,
    "ready": false,
    "notes": "Draft of the NPI Gate 2 business case one-pager is done. Blocked on the CX Translate sales calc (t6) for the financial case (investment, Year 1 revenue/GP, payback, ROI). Needs completing/polishing once t6 lands \u2014 no rush.",
    "created": "2026-12-29T09:59:02Z",
    "closed": null
  },

  {
    "id": "t21",
    "title": "Breakdown by customer (CX Vizz + CX Translate)",
    "stream": "cx-suite",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2027-01-01",
    "ready": false,
    "notes": "Likely a nearer-term cut of the full customer margin breakdown (t8/t9, due 31 Jan) — check whether this replaces that deadline or is a separate, smaller ask.",
    "created": "2026-12-29T09:59:02Z",
    "closed": null
  },

  {
    "id": "t22",
    "title": "Discount for H&M",
    "stream": "cx-translate",
    "stakeholder": "self",
    "status": "not-started",
    "due": "2027-01-01",
    "ready": false,
    "notes": "Follows on from the H&M QBR (Dec 2026).",
    "created": "2026-12-29T09:59:02Z",
    "closed": null
  },

  {
    "id": "t23",
    "title": "Improved reporting deck",
    "stream": "cx-suite",
    "stakeholder": "kara-howard",
    "status": "not-started",
    "due": "2027-01-01",
    "ready": false,
    "notes": "Check whether this is the So What / Now What template (t1) or the actual CX Suite monthly deck itself.",
    "created": "2026-12-29T09:59:02Z",
    "closed": null
  }
];
