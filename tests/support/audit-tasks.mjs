// Lists the tasks whose tests are not the same as the examples of their .md (docs/notes/task-quality-bar.md, THE STANDARD).
// Run: node tests/support/audit-tasks.mjs . <file with a JSON array of solved task ids, optional>
import fs from "node:fs"; import path from "node:path";
const root = process.argv[2];
const stages = fs.readFileSync(path.join(root, "plan/stages.js"), "utf8");
const tasks = [...stages.matchAll(/\{"id":"([^"]+)","title":"[^"]*","level":"[^"]*","file":"([^"]+)","test":"([^"]*)"/g)].map(m => ({ id: m[1], md: m[2], test: m[3] }));
const done = new Set(process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], "utf8")) : []);
const stageOf = {}; let cur = "";
for (const line of stages.split("\n")) { const s = /\{ id: "([^"]+)"/.exec(line); if (s) cur = s[1]; const t = /"id":"([^"]+)"/.exec(line); if (t) stageOf[t[1]] = cur; }
const rows = [];
for (const t of tasks) {
  const mdPath = path.join(root, t.md); if (!fs.existsSync(mdPath)) continue;
  const md = fs.readFileSync(mdPath, "utf8");
  const examples = (md.match(/^## Example \d+/gm) || []).length;
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).scripts; const script = pkg[t.test.replace(/^npm run /, "")] || ""; const tf = /(tests\/\S+?\.test\.ts)/.exec(script)?.[1]; if (!tf) { rows.push([t.id, stageOf[t.id], done.has(t.id) ? "done" : "", examples, "-", "-", "-", "no test file"]); continue; }
  const test = fs.readFileSync(path.join(root, tf), "utf8");
  const its = (test.match(/\bit(\.each\([^]*?\))?\(\s*["'`]/g) || []).length;
  const each = (test.match(/\bit\.each/g) || []).length;
  const numbered = (test.match(/\bit\(\s*["'`]\d+\. /g) || []).length;
  const internals = (test.match(/toHaveBeenCalled|mock\.calls|\.calls\[|calls\.length|state\./g) || []).length;
  const asyncy = /setTimeout|Promise\.race|AbortSignal|for await|retry|timeout|signal/i.test(md + test) ? "async" : "";
  const tryOk = fs.existsSync(path.join(path.dirname(mdPath), "try.ts")) ? "" : "no try";
  // No Explanation, more than one request in one example, a starter longer than 110 lines (BACKEND-033, 2026-12-29).
  const parts = md.split(/^(?=## )/m).filter(p => /^## Example \d+/.test(p));
  const noExplanation = parts.filter(p => !p.includes("**Explanation:**")).map(p => /\d+/.exec(p)[0]);
  const manyRequests = parts.filter(p => (p.match(/^\s*(?:INPUT:.*?)?(?:GET|POST|PUT|PATCH|DELETE)\s+\//gm) || []).length > 1).map(p => /\d+/.exec(p)[0]);
  const starter = mdPath.replace(/\.md$/, ".ts"); const starterLines = fs.existsSync(starter) ? fs.readFileSync(starter, "utf8").split("\n").length : 0;
  const clear = [noExplanation.length ? `NO EXPLANATION: ${noExplanation}` : "", manyRequests.length ? `MANY REQUESTS: ${manyRequests}` : "", starterLines > 110 ? `LONG STARTER: ${starterLines}` : ""].filter(Boolean).join(" ");
  const ok = !clear && numbered === its && each === 0 && its === examples && internals === 0;
  rows.push([t.id, stageOf[t.id], done.has(t.id) ? "done" : "", examples, its + (each ? `+${each}each` : ""), numbered, internals, [ok ? "OK" : "", clear, asyncy, tryOk].filter(Boolean).join(" ")]);
}
console.log("id\tstage\tdone\texamples\ttests\tnumbered\tinternals\tnote");
for (const r of rows) console.log(r.join("\t"));
const bad = rows.filter(r => !String(r[7]).startsWith("OK"));
console.log(`\ntotal ${rows.length}, OK ${rows.length - bad.length}, to fix ${bad.length}, to fix not done ${bad.filter(r => r[2] !== "done").length}`);
