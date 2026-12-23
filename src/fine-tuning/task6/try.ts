// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ft:6   Example 2: npm run try:ft:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { splitExamples } from "./task6";

await tryExample(1, {
  1: () => splitExamples(["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"], 5),
  2: () => splitExamples(["a", "b", "c", "d"], 4),
  3: () => splitExamples(["a", "b", "c"], 10),
  4: () => splitExamples(["a", "b", "c", "d", "e"], 2),
});
