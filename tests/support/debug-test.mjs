// F5 -> "Debug one test": runs one numbered test of the task whose file is open, and stops at your breakpoints.
// node tests/support/debug-test.mjs <folder of the open file> <test number>
// src/backend/task14 + 8  ->  tests/backend/task14.test.ts, only the test "8. ..."
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const [folder = "", number = ""] = process.argv.slice(2);
const [category, task] = path.relative(path.join(root, "src"), folder).split(path.sep);

if (!category || !task?.startsWith("task") || !/^\d+$/.test(number)) {
  console.error("ERROR: open a file of the task (for example src/backend/task14/task14.ts) and give a test number (for example 8).");
  process.exit(1);
}

const file = `tests/${category}/${task}.test.ts`;
// testTimeout=0: the test waits while you are stopped at a breakpoint.
const args = [path.join(root, "tests", "support", "vitest.mjs"), "run", file, number, "--testTimeout=0", "--no-file-parallelism"];
const child = spawn(process.execPath, args, { cwd: root, stdio: "inherit" });
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
