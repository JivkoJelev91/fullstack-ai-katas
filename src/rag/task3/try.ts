// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:rag:3   Example 2: npm run try:rag:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { joinResults } from "./task3";

await tryExample(1, {
  1: () => joinResults(["a", "b", "c"], ["c", "a"]),
  2: () => joinResults(["a", "b", "c"], ["b"]),
  3: () => joinResults(["a", "b"], ["a", "b"]),
  4: () => joinResults(["a"], []),
  5: () => joinResults([], ["x", "y"]),
});
