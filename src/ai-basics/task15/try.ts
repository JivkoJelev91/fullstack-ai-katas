// Runs your function with one example from task15.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:15   Example 2: npm run try:basics:15 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { scoreByCategory } from "./task15";

const results = [
  { category: "billing", expected: "refund", actual: "refund" },
  { category: "billing", expected: "cancel", actual: "refund" },
  { category: "bug", expected: "crash", actual: "crash" },
];

const right = (category: string) => ({ category, expected: "x", actual: "x" });
const wrong = (category: string) => ({ category, expected: "x", actual: "y" });

await tryExample(1, {
  1: () => scoreByCategory(results),
  2: () => scoreByCategory([right("a"), wrong("b"), right("c"), wrong("c")]),
  3: () => scoreByCategory([right("a"), wrong("a"), wrong("a")]),
  4: () => scoreByCategory([]),
});
