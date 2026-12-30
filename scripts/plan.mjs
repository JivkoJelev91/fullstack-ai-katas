// npm run plan: opens the plan in the browser, with working Run and Open buttons.
// The page may start only the commands of the tasks in plan/stages.js, and only from this computer.
import { exec, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const plan = path.join(root, "plan");
const PORT = 4747; // always the same: the browser keeps the ticks per address
const HOST = `127.0.0.1:${PORT}`;
const TIMEOUT = 120_000;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" };

// The same commands that the page builds: the tests of a task, or its code and text in VS Code.
function allowedCommands() {
  const page = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(plan, "stages.js"), "utf8"), page);
  const tasks = page.window.STAGES.flatMap((stage) => stage.tasks);
  // Some steps have no tests or no file (Docker, for example).
  const opens = tasks.filter((task) => task.file).map((task) => `code . "${task.code ?? task.file.replace(/md$/, "ts")}" "${task.file}"`);
  return new Set([...tasks.map((task) => task.test).filter(Boolean), ...opens]);
}

function run(command) {
  return new Promise((resolve) => {
    let signal = null;
    const child = exec(command, { cwd: root, maxBuffer: 20_000_000 }, (error, stdout, stderr) => {
      clearTimeout(timer);
      resolve({ code: error ? (error.code ?? 1) : 0, signal, stdout, stderr });
    });
    const timer = setTimeout(() => {
      signal = "SIGTERM";
      // On Windows child.kill() stops only the shell and leaves the tests running.
      if (process.platform === "win32") spawn("taskkill", ["/pid", String(child.pid), "/t", "/f"]);
      else child.kill();
    }, TIMEOUT);
  });
}

const server = http.createServer((req, res) => {
  answer(req, res).catch((error) => {
    console.error(error);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
});

async function answer(req, res) {
  const json = (status, body) => res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
  // Another site open in the browser must not be able to start anything here.
  if (req.headers.host !== HOST || (req.headers.origin && req.headers.origin !== `http://${HOST}`)) return json(403, { error: "Forbidden" });

  const url = new URL(req.url, `http://${HOST}`);
  if (url.pathname === "/api/run") {
    if (req.method !== "POST" || req.headers["content-type"] !== "application/json") return json(400, { error: "Bad request" });
    let body = "";
    for await (const piece of req) if ((body += piece).length > 10_000) return json(413, { error: "Too long" });
    let command;
    try { command = JSON.parse(body).command; } catch { return json(400, { error: "Bad request" }); }
    if (!command || !allowedCommands().has(command)) return json(403, { error: "This command is not in the plan" });
    return json(200, await run(command));
  }

  const file = path.join(plan, url.pathname === "/" ? "index.html" : path.basename(url.pathname));
  const type = TYPES[path.extname(file)];
  if (!type || !fs.existsSync(file)) return res.writeHead(404).end("Not found");
  res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" }).end(fs.readFileSync(file));
}

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `Port ${PORT} is busy. Is the plan already open at http://${HOST}?` : error.message);
  process.exit(1);
});
server.listen(PORT, "127.0.0.1", () => {
  const address = `http://${HOST}`;
  console.log(`The plan is open at ${address}\nStop it with Ctrl+C.`);
  if (process.argv.includes("--no-open")) return;
  const opener = { win32: ["cmd", ["/c", "start", "", address]], darwin: ["open", [address]] }[process.platform] ?? ["xdg-open", [address]];
  spawn(opener[0], opener[1], { stdio: "ignore" }).on("error", () => {});
});
