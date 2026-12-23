// Starts Vitest from "C:\..." even when the terminal is in "c:\...".
// With a lower-case drive letter Vitest loads itself twice on Windows,
// and every test file fails with "Vitest failed to find the runner".
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const upperDrive = (folder) => folder.replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const root = upperDrive(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."));
const cli = path.join(root, "node_modules", "vitest", "vitest.mjs");

// npm run test:backend:14 8  ->  only the test whose name starts with "8. "
const args = process.argv.slice(2).flatMap((arg) => (/^\d+$/.test(arg) ? ["-t", `(^|\\s)${arg}\\. `] : [arg]));

const child = spawn(process.execPath, [cli, ...args], { cwd: upperDrive(process.cwd()), stdio: "inherit" });
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
