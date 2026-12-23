// Runs your function with one example from task2.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:aiops:2   Example 2: npm run try:aiops:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { percentile } from "./task2";

await tryExample(1, {
  1: () => percentile([30, 10, 20, 40], 50),
  2: () => percentile([100, 9, 10], 95),
  3: () => percentile([4, 3, 2, 1], 25),
  4: () => percentile([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 90),
  5: () => percentile([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 92),
});
