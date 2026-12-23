// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:2   Example 2: npm run try:ai:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { withTimeout } from "./task2";

await tryExample(1, {
  1: () => withTimeout("Hi", 1, 1000),
  2: () => withTimeout("Hello", null, 50),
  3: () => withTimeout("Bye", 100, 20),
  4: () => withTimeout("Ok", 10, 100),
});
