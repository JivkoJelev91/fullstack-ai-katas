// Runs your function with one example from task16.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:16   Example 2: npm run try:basics:16 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { findRegressions } from "./task16";

const before = [{ id: "e1", passed: true }, { id: "e2", passed: true }, { id: "e3", passed: false }];
const after = [{ id: "e3", passed: true }, { id: "e2", passed: false }, { id: "e1", passed: true }, { id: "e4", passed: false }];

const all = (passed: boolean) => ["a", "b", "c"].map((id) => ({ id, passed }));

await tryExample(1, {
  1: () => findRegressions(before, after),
  2: () => findRegressions(all(true), all(false)),
  3: () => findRegressions([], [{ id: "a", passed: false }]),
});
