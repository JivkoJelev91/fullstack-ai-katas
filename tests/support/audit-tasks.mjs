// Lists the tasks whose tests are not the same as the examples of their .md (docs/notes/task-quality-bar.md, THE STANDARD).
// Run: node tests/support/audit-tasks.mjs . <file with a JSON array of solved task ids, optional>
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { z as zod } from "zod";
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
// Every new command or trick a task needs is shown with code in the theory of its part (BACKEND-034, 2026-12-29).
// theory-needs.json: task -> pieces of code that must be there; [] = checked, nothing new. A task without a line there was never checked.
const NEEDS = JSON.parse(fs.readFileSync(path.join(root, "tests/support/theory-needs.json"), "utf8"));
const page = { window: {} }; vm.createContext(page);
for (const name of ["theory", "examples", "more-examples"]) vm.runInContext(fs.readFileSync(path.join(root, `plan/${name}.js`), "utf8"), page);
const { THEORY, EXAMPLES, MORE_EXAMPLES } = page.window;
function notInTheory(id) {
  if (NEEDS["solved before this check (2026-12-29)"].includes(id)) return "";
  if (!NEEDS[id]) return "NOT IN theory-needs.json";
  let code = "";
  for (const [stage, theory] of Object.entries(THEORY)) for (const part of theory.parts ?? []) if (part.tasks?.includes(id)) {
    const key = part.id ?? part.h[1];
    code += [part.code, EXAMPLES[stage]?.[key]?.code, ...(MORE_EXAMPLES[stage]?.[key] ?? []).map((example) => example.code)].flat().join("\n");
  }
  const missing = NEEDS[id].filter((piece) => !code.includes(piece));
  return missing.length ? `NOT IN THEORY: ${missing.join(" , ")}` : "";
}
// The same data everywhere: example = test = try.ts = server (BACKEND-035, 2026-12-29: the server had one more conversation, so right code looked wrong).
const plain = (text) => text.replaceAll("\r", "").replaceAll('\\"', '"').replace(/(\d)_(?=\d)/g, "$1");
const stringsIn = (text) => [...new Set([...text.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)].map((m) => m[1]))].filter((s) => s && !/[…<>]/.test(s));
/** The text of a file and of the project files it imports: the data of an example can be in a shared file. */
function withImports(file, seen = new Set()) {
  if (seen.has(file) || !fs.existsSync(file) || /generated|tests.support/.test(file)) return "";
  seen.add(file); const text = plain(fs.readFileSync(file, "utf8"));
  return text + [...text.matchAll(/from "(\.[^"]+)"/g)].map((m) => withImports(path.join(path.dirname(file), m[1].replace(/\.ts$/, "") + ".ts"), seen)).join("\n");
}
/** The data in every createPrismaChatDb(...), chatDbOfTest(...) and the like: strings and numbers, in order. */
const databasesIn = (text) => [...text.matchAll(/await (?:create\w*Db|\w+DbOfTest)\(([^]*?)\);/g)].map((m) => m[1].replace(/\s+/g, "").replace(/,(?=[\]}])|,$/g, ""));
// Read by hand on 2026-12-29: the test has the same data, but builds it with code. The exact strings, so a changed example is reported again.
const BUILT_WITH_CODE = {
  "AGENT-003": ["no email (plan 1)", "no email (plan 2)"], // alwaysFails()
  "MCP-005": ["prompts/get", "prompts/list", "Invalid arguments for prompt summarize: words: Invalid input: expected string, received undefined"], // getPrompt, listPrompts; the test has the start of the message
  "WORK-001": [/^# Returns/], // ARTICLES in data.ts, with ` and real new lines
  "WORK-003": ["m3"], // chat(6)
  "WORK-004": ["evals/classifier-cases.ts"], // classifierScore()
  "BACKEND-024": ["Ana"], "BACKEND-025": ["Ana", "Bob"], // the users of the test helper
  "BACKEND-004": ["c1-m1", "c1-m2", "c2-m1", "c2-m2"], // insertMessages
};
const jsonIn = (text) => [...text.matchAll(/\{(?:[^{}]|\{[^{}]*\})*\}/g)].flatMap((m) => { try { return [JSON.stringify(JSON.parse(m[0]))]; } catch { return []; } });
function differentData(id, dir, testFile, examples) {
  const found = []; const file = (name) => path.join(dir, name);
  const test = plain(fs.readFileSync(testFile, "utf8")); const [top, ...its] = test.split(/^(?=\s*it\()/m); const shared = top + withImports(testFile).slice(test.length);
  for (const example of examples) {
    const number = /\d+/.exec(example)[0]; const block = plain(/^(`{3,})text\r?\n([^]*?)^\1/m.exec(example)?.[2] ?? "");
    const it = its.find((text) => new RegExp(`["'\`]${number}\\. `).test(text.slice(0, 40))); if (!it) continue; // numbered !== examples says it
    const has = (text, s) => text.includes(s) || s.split(/ /).every((word) => text.includes(word)) && /^(GET|POST|PUT|PATCH|DELETE) /.test(s);
    const free = it.includes("expect.any(String)"); // "error": "<any message>"
    const [before, output = ""] = block.split(/^OUTPUT:/m);
    const lost = [...stringsIn(before), ...stringsIn(output.replace(free ? /"error": "[^"]*"/g : /$^/, ""))].filter((s) => !has(it + shared, s) && !(BUILT_WITH_CODE[id] ?? []).some((known) => known.test?.(s) ?? known === s));
    if (lost.length) found.push(`Example ${number} not in the test: ${lost.map((s) => s.slice(0, 40)).join(" | ")}`);
  }
  if (!fs.existsSync(file("server.ts"))) return found;
  const databases = new Set([...databasesIn(test), ...databasesIn(plain(fs.readFileSync(file("server.ts"), "utf8"))), ...(fs.existsSync(file("try.ts")) ? databasesIn(plain(fs.readFileSync(file("try.ts"), "utf8"))) : [])]);
  if (databases.size > 1) found.push(`${databases.size} different databases in the tests, try.ts and server.ts`);
  if (fs.existsSync(file("requests.http"))) {
    const known = new Set(jsonIn(examples.join("\n"))); const other = fs.readFileSync(file("requests.http"), "utf8").split(/\r?\n/).filter((line) => line.startsWith("{")).flatMap(jsonIn).filter((body) => !known.has(body));
    if (other.length) found.push(`requests.http sends what no example has: ${other.join(" ")}`);
  }
  return found;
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
  const different = differentData(t.id, path.dirname(mdPath), path.join(root, tf), parts);
  const clear = [different.length ? `DIFFERENT DATA: ${different.join("; ")}` : "", stageOf[t.id] ? notInTheory(t.id) : "", wrongInput.length ? `WRONG INPUT: ${wrongInput}` : "", noExplanation.length ? `NO EXPLANATION: ${noExplanation}` : "", manyRequests.length ? `MANY REQUESTS: ${manyRequests}` : "", starterLines > 110 ? `LONG STARTER: ${starterLines}` : ""].filter(Boolean).join(" ");
  const ok = !clear && numbered === its && each === 0 && its === examples && internals === 0;
  rows.push([t.id, stageOf[t.id] ?? "outside", done.has(t.id) ? "done" : "", examples, its + (each ? `+${each}each` : ""), numbered, internals, [ok ? "OK" : "", clear, asyncy, tryOk].filter(Boolean).join(" ")]);
}
console.log("id\tstage\tdone\texamples\ttests\tnumbered\tinternals\tnote");
for (const r of rows) console.log(r.join("\t"));
const bad = rows.filter(r => !String(r[7]).startsWith("OK"));
console.log(`\ntotal ${rows.length}, OK ${rows.length - bad.length}, to fix ${bad.length}, to fix not done ${bad.filter(r => r[2] !== "done").length}`);
