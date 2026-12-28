// Runs your function with one example from task21.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:21   Example 2: npm run try:basics:21 2   (for F5, change the number after tryExample)
// With "real" at the end, the model on your computer answers (npm run try:basics:21 1 real).
import { realOr, tryExample } from "../try-helpers";
import { play } from "./play";

await tryExample(1, {
  1: () => play([["Where are you?", "Sofia"]], ["How long?", "How long?"], { "How long?": "5 days" }, realOr),
  2: () => play([["How long?", "old"]], ["How long?"], { "How long?": "new" }, realOr),
  3: () => play([["Where are you?", "Sofia"]], ["How long?", "How much?", "How long?"], { "How long?": "5 days", "How much?": "10 euro" }, realOr),
  4: () => play([["c?", "C"]], ["a?", "b?", "c?", "a?", "b?"], { "a?": "A", "b?": "B" }, realOr),
});
