// Builds index.html (with every task baked in) and sw.js from src/.
// Usage: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { TASKS, REPORTS } from "./src/tasks.js";

const STREAMS = ["microsoft-alliance","cx-translate","cx-vizz","cx-email","cx-connect","cx-suite","cx-consultancy","encrypted-sip","provisioning","admin","other"];
const STAKEHOLDERS = ["kara-howard","david-groves","jules-barrow","rufus-grig","katrina-king","gareth-porter","dan-ovens","gary-muchmore","sam","cherry","braiden","taimur","jas","katie-simmons","self"];
const STATUSES = ["not-started","in-progress","waiting","done"];

const ids = new Set();
const problems = [];
for (const t of TASKS) {
  const where = `task ${t.id || "(no id)"}`;
  if (!t.id) problems.push(`${where}: missing id`);
  if (ids.has(t.id)) problems.push(`${where}: duplicate id`);
  ids.add(t.id);
  if (!t.title) problems.push(`${where}: missing title`);
  if (!STREAMS.includes(t.stream)) problems.push(`${where}: unknown stream "${t.stream}"`);
  if (!STAKEHOLDERS.includes(t.stakeholder)) problems.push(`${where}: unknown stakeholder "${t.stakeholder}"`);
  if (!STATUSES.includes(t.status)) problems.push(`${where}: unknown status "${t.status}"`);
  if (t.due !== null && !/^\d{4}-\d{2}-\d{2}$/.test(t.due || "")) problems.push(`${where}: due must be YYYY-MM-DD or null`);
  if (t.status === "done" && !t.closed) problems.push(`${where}: done tasks need a "closed" timestamp`);
}
const R_STATUSES = ["not-started","in-progress","nearly-there","ready","sent"];
for (const r of REPORTS) {
  if (!r.id || !r.name || !r.audience) problems.push(`report ${r.id}: needs id, name, audience`);
  if (!/^\d{4}-\d{2}$/.test(r.month || "")) problems.push(`report ${r.id}: month must be YYYY-MM`);
  if (!(r.dueDay >= 1 && r.dueDay <= 28)) problems.push(`report ${r.id}: dueDay must be 1-28`);
  if (!R_STATUSES.includes(r.status)) problems.push(`report ${r.id}: unknown status "${r.status}"`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

const built = new Date().toISOString();
const json = JSON.stringify(TASKS).replace(/</g, "\\u003c");
const html = readFileSync("src/app.html", "utf8")
  .replace("/*__TASKS__*/[]", json)
  .replace("/*__BUILT__*/", built)
  .replace("/*__REPORTS__*/[]", JSON.stringify(REPORTS).replace(/</g, "\\u003c"));
writeFileSync("index.html", html);

const sw = readFileSync("src/sw.js", "utf8").replace("__VERSION__", built);
writeFileSync("sw.js", sw);

console.log(`Built index.html with ${TASKS.length} tasks (${TASKS.filter(t => t.status !== "done").length} open).`);
