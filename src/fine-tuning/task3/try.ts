// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ft:3   Example 2: npm run try:ft:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { makeLabels } from "./task3";

await tryExample(1, {
  1: () => makeLabels([{ id: 11, role: "user" }, { id: 12, role: "user" }, { id: 13, role: "assistant" }]),
  2: () => makeLabels([
  { id: 7, role: "system" },
  { id: 21, role: "user" },
  { id: 35, role: "assistant" },
  { id: 36, role: "assistant" },
]),
  3: () => makeLabels([
  { id: 41, role: "user" },
  { id: 52, role: "assistant" },
  { id: 43, role: "user" },
  { id: 54, role: "assistant" },
  { id: 55, role: "assistant" },
]),
});
