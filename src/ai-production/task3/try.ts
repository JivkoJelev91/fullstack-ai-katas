// Runs your function with one example from task3.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:aiops:3   Example 2: npm run try:aiops:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { play } from "./play";

await tryExample(1, {
  1: () => play([], [["How long?", "How long?"]]),
  2: () => play([], [["a", "a", "a", "a", "a"]]),
  3: () => play([], [["a", "b"]]),
  4: () => play([["a", "ready"]], [["a"]]),
  5: () => play([], [["How long?", "How long?"], ["How long?"]]),
});
