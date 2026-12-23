// Runs your function with one example from task7.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:interview:7   Example 2: npm run try:interview:7 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { stepOrder } from "./task7";

await tryExample(1, {
  1: () => stepOrder([
  { name: "email", needs: ["hotel", "flight"] },
  { name: "hotel", needs: ["flight"] },
  { name: "flight", needs: [] },
]),
  2: () => stepOrder([
  { name: "a", needs: ["c"] },
  { name: "b", needs: [] },
  { name: "c", needs: [] },
  { name: "d", needs: [] },
]),
  3: () => stepOrder([
  { name: "report", needs: ["sales"] },
  { name: "sales", needs: [] },
  { name: "chart", needs: [] },
]),
  4: () => stepOrder([
  { name: "a", needs: ["b"] },
  { name: "b", needs: ["a"] },
]),
  5: () => stepOrder([
  { name: "ok", needs: [] },
  { name: "x", needs: ["y"] },
  { name: "y", needs: ["z"] },
  { name: "z", needs: ["x"] },
]),
});
