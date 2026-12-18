// Runs your function with the example from task2.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:2   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { costByModel } from "./task2";

const prices = { small: { input: 1, output: 4 }, big: { input: 5, output: 20 } };
const calls = [
  { model: "small", inputTokens: 2000000, outputTokens: 0 },
  { model: "big", inputTokens: 3000000, outputTokens: 5000000 },
  { model: "small", inputTokens: 6000000, outputTokens: 7000000 },
];

await tryIt(() => costByModel(calls, prices), { small: 36, big: 115 });
await tryIt(() => costByModel([{ model: "small", inputTokens: 500000, outputTokens: 0 }], prices), { small: 0.5 });
await tryIt(() => costByModel([], prices), {});
