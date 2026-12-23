// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:4   Example 2: npm run try:ai:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { readTexts } from "./task4";

await tryExample(1, {
  1: () => readTexts(['data: {"te', 'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n']),
  2: () => readTexts(['data: {"text":"Hi"}\n\ndata: {"text":"Bye"}']),
  3: () => readTexts(['data: {"text":"o', 'ne"}\n', '\ndata: {"text":"two"}\n\n']),
  4: () => readTexts([]),
});
