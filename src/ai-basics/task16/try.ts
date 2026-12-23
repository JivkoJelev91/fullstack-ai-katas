// Runs your function with one example from task16.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:16   Example 2: npm run try:basics:16 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { findRegressions } from "./task16";

await tryExample(1, {
  1: () => findRegressions([{ id: "e1", passed: true }, { id: "e2", passed: true }, { id: "e3", passed: false }], [{ id: "e3", passed: true }, { id: "e2", passed: false }, { id: "e1", passed: true }, { id: "e4", passed: false }]),
  2: () => findRegressions([{ id: "a", passed: true }, { id: "b", passed: true }], [{ id: "b", passed: false }, { id: "a", passed: false }]),
  3: () => findRegressions([{ id: "a", passed: true }, { id: "b", passed: true }, { id: "c", passed: true }], [{ id: "a", passed: false }, { id: "b", passed: false }, { id: "c", passed: false }]),
  4: () => findRegressions([{ id: "a", passed: true }], [{ id: "a", passed: true }, { id: "b", passed: false }]),
  5: () => findRegressions([{ id: "a", passed: false }], [{ id: "a", passed: false }]),
  6: () => findRegressions([{ id: "a", passed: true }, { id: "b", passed: true }], [{ id: "b", passed: true }]),
});
