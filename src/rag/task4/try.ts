// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:rag:4   Example 2: npm run try:rag:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { buildFilter } from "./task4";

await tryExample(1, {
  1: () => buildFilter("acme", []),
  2: () => buildFilter("acme", ["d1", "d2"]),
  3: () => buildFilter("globex", ["x"]),
});
