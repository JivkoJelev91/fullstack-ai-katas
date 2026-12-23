// Runs your function with one example from task4.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:aiops:4   Example 2: npm run try:aiops:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { whatDropped } from "./task4";

await tryExample(1, {
  1: () => whatDropped({ correct: 90, polite: 80, short: 70 }, { correct: 85, polite: 78, short: 95 }, 2),
  2: () => whatDropped({ a: 10, b: 10 }, { a: 5, b: 5 }, 2),
  3: () => whatDropped({ a: 10 }, { a: 7 }, 3),
  4: () => whatDropped({ a: 10 }, { a: 6 }, 3),
  5: () => whatDropped({ a: 10, b: 10 }, { a: 9, b: 11 }, 0),
});
