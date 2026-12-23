// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:6   Example 2: npm run try:interview:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { runJobs } from "./jobs";

await tryExample(1, {
  1: () => runJobs([["a", 120], ["b", 30], ["c", 30], ["d", 30]], 2),
  2: () => runJobs([["x", 20], ["y", 20], ["z", 20]], 1),
  3: () => runJobs([["p", 90], ["q", 60], ["r", 30]], 10),
});
