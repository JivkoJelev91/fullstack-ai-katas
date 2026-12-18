// Runs your function with the example from task28.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:28   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { report } from "./task28";

const runs = [
  { passed: true, inputTokens: 2000, outputTokens: 500, ms: 800 },
  { passed: false, inputTokens: 3000, outputTokens: 1500, ms: 1300 },
  { passed: true, inputTokens: 1000, outputTokens: 1000, ms: 950 },
];

await tryIt(() => report(runs, { input: 3, output: 15 }), { passed: 2, total: 3, cost: 0.063, averageMs: 1017 });
await tryIt(() => report([], { input: 3, output: 15 }), { passed: 0, total: 0, cost: 0, averageMs: 0 });
