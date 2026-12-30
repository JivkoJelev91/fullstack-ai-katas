// Runs your function with one example from task6.md, without the tests. Shows your console.log and the trace.
// Example 1: F5 or npm run try:aiops:6   Example 2: npm run try:aiops:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { spansOf } from "./trace";

const show = async (trace: Promise<unknown>) => console.dir(await trace, { depth: null });

await tryExample(1, {
  1: () => show(spansOf([["plan", 0.25], ["getWeather", 0.5]])),
  2: () => show(spansOf([["answer", 1]])),
  3: () => show(spansOf([["search", 0.5, 20], ["answer", 0.25]])),
});
