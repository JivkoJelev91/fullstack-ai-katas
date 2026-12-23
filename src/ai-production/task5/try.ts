// Runs your function with one example from task5.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:aiops:5   Example 2: npm run try:aiops:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { pickModel } from "./task5";

await tryExample(1, {
  1: () => pickModel(1205, 10),
  2: () => pickModel(1210, 10),
  3: () => pickModel(1299, 100),
  4: () => pickModel(142, 42),
  5: () => pickModel(1200, 0),
});
