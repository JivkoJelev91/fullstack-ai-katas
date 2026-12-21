// Runs your function with one example from task26.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:26   Example 2: npm run try:basics:26 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { runLimited } from "./task26";

const start = Date.now();
let running = 0;
const job = (index: number, ms: number, result: string) => async () => {
  running++;
  console.log(`(${Date.now() - start} ms: job ${index} starts, ${running} running)`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  running--;
  console.log(`(${Date.now() - start} ms: job ${index} is done)`);
  return result;
};

await tryExample(1, {
  1: () => runLimited([job(0, 30, "a"), job(1, 10, "b"), job(2, 10, "c"), job(3, 10, "d")], 2),
  2: () => runLimited([job(0, 30, "result 0"), job(1, 20, "result 1"), job(2, 10, "result 2")], 3),
  3: () => runLimited([], 2),
});
