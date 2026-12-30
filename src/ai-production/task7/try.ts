// Runs your function with one example from task7.md, without the tests. Shows your console.log and the trace.
// Example 1: F5 or npm run try:aiops:7   Example 2: npm run try:aiops:7 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { spansOf } from "./trace";

const show = async (trace: Promise<unknown>) => console.dir(await trace, { depth: null });

await tryExample(1, {
  1: () => show(spansOf([["plan", 0.25], ["getWeather", 0.5]])),
  2: () => show(spansOf([["plan", 0.25], ["getWeather", new Error("timeout")], ["answer", 1]])),
  3: () => show(spansOf([["plan", new Error("no key")], ["answer", 1]])),
  4: () => show(spansOf([["answer", 1]])),
});
