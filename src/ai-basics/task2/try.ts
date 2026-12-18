// Runs your function with the example from task2.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:2   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { costByModel } from "./task2";

const prices = { "claude-haiku-5-5": { input: 1, output: 4 }, "claude-opus-5-5": { input: 5, output: 20 } };
const calls = [
  { model: "claude-haiku-5-5", inputTokens: 2000000, outputTokens: 0 },
  { model: "claude-opus-5-5", inputTokens: 3000000, outputTokens: 5000000 },
  { model: "claude-haiku-5-5", inputTokens: 6000000, outputTokens: 7000000 },
];

await tryIt(() => costByModel(calls, prices), { "claude-haiku-5-5": 36, "claude-opus-5-5": 115 });
await tryIt(() => costByModel([{ model: "claude-haiku-5-5", inputTokens: 500000, outputTokens: 0 }], prices), { "claude-haiku-5-5": 0.5 });
await tryIt(() => costByModel([], prices), {});
