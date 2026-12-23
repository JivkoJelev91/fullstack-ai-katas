// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:6   Example 2: npm run try:langchain:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { choosePath } from "./task6";

await tryExample(1, {
  1: () => choosePath({ amount: 20 }),
  2: () => choosePath({ amount: 50 }),
  3: () => choosePath({ amount: 50.5 }),
  4: () => choosePath({ amount: 900 }),
});
