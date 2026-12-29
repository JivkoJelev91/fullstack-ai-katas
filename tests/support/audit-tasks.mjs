// Lists the tasks whose tests are not the same as the examples of their .md (docs/notes/task-quality-bar.md, THE STANDARD).
// Run: node tests/support/audit-tasks.mjs . <file with a JSON array of solved task ids, optional>
import fs from "node:fs"; import path from "node:path"; import { z as zod } from "zod";
const root = process.argv[2];
const stages = fs.readFileSync(path.join(root, "plan/stages.js"), "utf8");
const tasks = [...stages.matchAll(/\{"id":"([^"]+)","title":"[^"]*","level":"[^"]*","file":"([^"]+)","test":"([^"]*)"/g)].map(m => ({ id: m[1], md: m[2], test: m[3] }));
// The old SQL and Prisma exercises are not in the plan, but they are tasks too: they were never checked before 2026-12-29.
const scripts = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).scripts;
for (const file of fs.readdirSync(path.join(root, "src"), { recursive: true }).map(name => `src/${name.replaceAll("\\", "/")}`).filter(name => /\/task\d+\/task\d+\.md$/.test(name) && !tasks.some(task => task.md === name))) {
  const text = fs.readFileSync(path.join(root, file), "utf8"); const id = /Task ID:\*\* (\S+)/.exec(text)?.[1]; const script = /npm run (test:\S+?)`/.exec(text)?.[1];
  if (id && scripts[script]) tasks.push({ id, md: file, test: `npm run ${script}` });
}
const done = new Set(process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], "utf8")) : []);
const stageOf = {}; let cur = "";
for (const line of stages.split("\n")) { const s = /\{ id: "([^"]+)"/.exec(line); if (s) cur = s[1]; const t = /"id":"([^"]+)"/.exec(line); if (t) stageOf[t[1]] = cur; }
const rows = [];
// INPUT looks like LeetCode: only `name = value`, and every value is real data that JavaScript can read, or one request.
// The database, the answers of a fake model, the tools... are not INPUT: they are above it, under a title in capitals (BACKEND-026, 2026-12-29).
const REQUEST = /^(?:GET|POST|PUT|PATCH|DELETE)\s+\/\S*/;
const HELPERS = /\b(db|llm|model|client|verifier|embedder|handler|provider|servers?Client)\s*=(?!=)/;
/** `a = 1, b = 2` or one per line. Every value is run, so a word like `same as Example 1` or `the chunks above` is an error. */
function areValues(text, separator = ", ") {
  const names = [];
  const code = text.trim().replace(/(^|\n\s*|, )([A-Za-z_]\w*)\s*=(?!=)/g, (all, before, name) => (names.push(name), `${before}${name}=`)).replace(/,?\n\s*(?=[A-Za-z_]\w*=)/g, separator);
  if (!names.length || !new RegExp(`^${names[0]}=`).test(code)) return false;
  try { new Function("z", `let ${code};`)(zod); return true; } catch { return false; }
}
function inputIsWrong(example) {
  const block = (/^(`{3,})text\r?\n([^]*?)^\1/m.exec(example)?.[2] ?? "").replace(/\r/g, "");
  const input = /^INPUT:([^]*?)(?=^OUTPUT:)/m.exec(block)?.[1].trim();
  if (!input) return true;
  const above = block.slice(0, block.indexOf("INPUT:")).trim();
  if (above && !/^[A-Z]{3,}/.test(above)) return true;
  if (/^(DATABASE|BEFORE)\b/.test(above)) {
    const [title, ...data] = above.split("\n");
    if (!/^(DATABASE|BEFORE)( before)? the (request|call):$/.test(title) || !areValues(data.join("\n"))) return true;
  }
  if (REQUEST.test(input)) return input.includes("\n");
  return HELPERS.test(input) || !areValues(input);
}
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
  const wrongInput = parts.filter(inputIsWrong).map(p => /\d+/.exec(p)[0]);
  const clear = [wrongInput.length ? `WRONG INPUT: ${wrongInput}` : "", noExplanation.length ? `NO EXPLANATION: ${noExplanation}` : "", manyRequests.length ? `MANY REQUESTS: ${manyRequests}` : "", starterLines > 110 ? `LONG STARTER: ${starterLines}` : ""].filter(Boolean).join(" ");
  const ok = !clear && numbered === its && each === 0 && its === examples && internals === 0;
  rows.push([t.id, stageOf[t.id] ?? "outside", done.has(t.id) ? "done" : "", examples, its + (each ? `+${each}each` : ""), numbered, internals, [ok ? "OK" : "", clear, asyncy, tryOk].filter(Boolean).join(" ")]);
}
console.log("id\tstage\tdone\texamples\ttests\tnumbered\tinternals\tnote");
for (const r of rows) console.log(r.join("\t"));
const bad = rows.filter(r => !String(r[7]).startsWith("OK"));
console.log(`\ntotal ${rows.length}, OK ${rows.length - bad.length}, to fix ${bad.length}, to fix not done ${bad.filter(r => r[2] !== "done").length}`);
