// Runs your function with one example from task18.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:18   Example 2: npm run try:basics:18 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { recallAt } from "./task18";

await tryExample(1, {
  1: () => recallAt(["a", "b", "c", "d"], ["a", "d"], 4),
  2: () => recallAt(["a", "b", "c", "d"], ["a", "d"], 2),
  3: () => recallAt(["a", "b"], ["x"], 2),
  4: () => recallAt(["a", "b", "c"], ["c"], 2),
  5: () => recallAt(["a", "b", "c", "d"], ["a", "b", "c", "d"], 1),
  6: () => recallAt(["a"], ["a", "b"], 5),
});
