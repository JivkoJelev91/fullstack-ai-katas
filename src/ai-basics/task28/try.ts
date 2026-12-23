// Runs your function with one example from task28.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:28   Example 2: npm run try:basics:28 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { report } from "./task28";

await tryExample(1, {
  1: () => report([{ passed: true, inputTokens: 250000, outputTokens: 125000, ms: 800 }, { passed: false, inputTokens: 500000, outputTokens: 250000, ms: 1300 }, { passed: true, inputTokens: 250000, outputTokens: 125000, ms: 950 }], { input: 2, output: 8 }),
  2: () => report([{ passed: true, inputTokens: 1000000, outputTokens: 0, ms: 100 }], { input: 3, output: 15 }),
  3: () => report([{ passed: false, inputTokens: 0, outputTokens: 0, ms: 100 }, { passed: true, inputTokens: 0, outputTokens: 0, ms: 101 }, { passed: false, inputTokens: 0, outputTokens: 0, ms: 101 }], { input: 2, output: 8 }),
  4: () => report([{ passed: true, inputTokens: 0, outputTokens: 0, ms: 10 }, { passed: true, inputTokens: 0, outputTokens: 0, ms: 11 }], { input: 2, output: 8 }),
  5: () => report([{ passed: false, inputTokens: 1, outputTokens: 0, ms: 5 }], { input: 2, output: 8 }),
});
