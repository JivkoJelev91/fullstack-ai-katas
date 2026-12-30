// npm run dev: the database, the server and the screen, all in one terminal. Ctrl+C stops everything.
import { PGlite } from "@electric-sql/pglite";
import { vector } from "@electric-sql/pglite-pgvector";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

if (!fs.existsSync(".env")) {
  fs.copyFileSync(".env.example", ".env");
  console.log("Made .env from .env.example");
}
process.loadEnvFile(".env");

// A real Postgres that runs inside Node, so there is nothing to install. The data stays in .data/
const databases = [];
async function startDatabase(port, folder) {
  const db = await PGlite.create({ dataDir: folder, extensions: { vector } });
  const server = new PGLiteSocketServer({ db, port, host: "127.0.0.1", maxConnections: 20 });
  await server.start();
  databases.push({ db, server });
}

if (process.env.DATABASE_URL?.includes("127.0.0.1:5433")) {
  fs.mkdirSync(".data", { recursive: true });
  try {
    await startDatabase(5433, ".data/postgres");
    await startDatabase(5434); // empty, only for "npm run db:change"
  } catch (error) {
    console.error(`The database did not start: ${error.message}\nIs "npm run dev" already running in another terminal?`);
    process.exit(1);
  }
}

const tool = (file) => path.join("node_modules", file);
const run = (...args) => spawn(process.execPath, args, { stdio: "inherit" });

// Not spawnSync: the database lives in this process and must be free to answer.
const migrated = await new Promise((done) => run(tool("prisma/build/index.js"), "migrate", "deploy").on("exit", done));
if (migrated !== 0) process.exit(1);

const children = [
  run(tool("tsx/dist/cli.mjs"), "watch", "--clear-screen=false", "server/index.ts"),
  run(tool("vite/bin/vite.js")),
];

let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    // On Windows kill() stops only the first process and leaves the ones it started.
    if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/t", "/f"]);
    else child.kill();
  }
  for (const { db, server } of databases) {
    await server.stop().catch(() => {});
    await db.close().catch(() => {});
  }
  process.exit(0);
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
process.on("SIGHUP", stop); // the terminal was closed
for (const child of children) child.on("exit", stop);
