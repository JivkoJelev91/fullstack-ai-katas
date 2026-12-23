// Runs your function with one example from task15.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:15   Example 2: npm run try:basics:15 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { scoreByCategory } from "./task15";

await tryExample(1, {
  1: () => scoreByCategory([{ category: "billing", expected: "refund", actual: "refund" }, { category: "billing", expected: "cancel", actual: "refund" }, { category: "bug", expected: "crash", actual: "crash" }]),
  2: () => scoreByCategory([{ category: "a", expected: "yes", actual: "yes" }, { category: "b", expected: "yes", actual: "no" }, { category: "c", expected: "yes", actual: "yes" }, { category: "c", expected: "yes", actual: "no" }]),
  3: () => scoreByCategory([{ category: "a", expected: "yes", actual: "yes" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }]),
  4: () => scoreByCategory([{ category: "bug", expected: "crash", actual: "crash" }, { category: "billing", expected: "refund", actual: "refund" }, { category: "bug", expected: "crash", actual: "crash" }, { category: "bug", expected: "slow", actual: "crash" }, { category: "bug", expected: "login", actual: "crash" }]),
});
