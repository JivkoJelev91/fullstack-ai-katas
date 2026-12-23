// Runs your function with one example from task6.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:rag:6   Example 2: npm run try:rag:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { firstHit } from "./task6";

await tryExample(1, {
  1: () => firstHit(["a", "b", "c"], ["a"]),
  2: () => firstHit(["a", "b", "c"], ["c", "b"]),
  3: () => firstHit(["a", "b", "c"], ["x"]),
  4: () => firstHit(["a", "b", "c", "d"], ["d"]),
  5: () => firstHit(["x", "y", "a", "b"], ["b", "a"]),
});
