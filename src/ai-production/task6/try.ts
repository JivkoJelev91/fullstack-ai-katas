// Runs your function with one example from task6.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:aiops:6   Example 2: npm run try:aiops:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { spansOf } from "./trace";

await tryExample(1, {
  1: () => spansOf([["plan", "model", 0.25], ["getWeather", "tool", 0.5]]),
  2: () => spansOf([["plan", "model", 0.25], ["getWeather", "tool", new Error("timeout")], ["answer", "model", 1]]),
  3: () => spansOf([["answer", "model", 1]]),
  4: () => spansOf([["search", "tool", 0.5, 20], ["answer", "model", 0.25]]),
  5: () => spansOf([["plan", "model", new Error("no key")], ["answer", "model", 1]]),
});
