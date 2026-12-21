// Runs your function with one example from task19.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:19   Example 2: npm run try:basics:19 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { retry } from "./task19";

const wait = async (seconds: number) => console.log(`wait(${seconds})`);
// A call that throws this many times, then returns "ok".
const failing = (failures: number) => async () => {
  if (failures-- > 0) throw new Error("busy");
  return "ok";
};

await tryExample(1, {
  1: () => retry(failing(2), 3, wait),
  2: () => retry(failing(4), 5, wait),
  3: () => retry(failing(Infinity), 3, wait),
});
