// Runs your function with one example from task28.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:28   Example 2: npm run try:basics:28 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { report } from "./task28";

const runs = [
  { passed: true, inputTokens: 2000, outputTokens: 500, ms: 800 },
  { passed: false, inputTokens: 3000, outputTokens: 1500, ms: 1300 },
  { passed: true, inputTokens: 1000, outputTokens: 1000, ms: 950 },
];

await tryExample(1, {
  1: () => report(runs, { input: 3, output: 15 }),
  2: () => report([], { input: 3, output: 15 }),
});
