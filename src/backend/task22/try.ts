// Runs your function with one example from task22.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:backend:22   Example 2: npm run try:backend:22 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { loadConfig } from "./task22";

await tryExample(1, {
  1: () => loadConfig({ PORT: "8080", DATABASE_URL: "postgres://db" }),
  2: () => loadConfig({ DATABASE_URL: "postgres://db" }),
  3: () => loadConfig({ PORT: "8080" }),
  4: () => loadConfig({ PORT: "65535", DATABASE_URL: "postgres://user:pass@host/db" }),
  5: () => loadConfig({ DATABASE_URL: "a", OTHER: "x" }),
});
