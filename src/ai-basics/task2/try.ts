// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:2   Example 2: npm run try:basics:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { costByModel } from "./task2";

const prices = { "claude-haiku-5-5": { input: 1, output: 4 }, "claude-opus-5-5": { input: 5, output: 20 } };
const calls = [
  { model: "claude-haiku-5-5", inputTokens: 2000000, outputTokens: 0 },
  { model: "claude-opus-5-5", inputTokens: 3000000, outputTokens: 5000000 },
  { model: "claude-haiku-5-5", inputTokens: 6000000, outputTokens: 7000000 },
];

await tryExample(1, {
  1: () => costByModel(calls, prices),
  2: () => costByModel([{ model: "claude-haiku-5-5", inputTokens: 500000, outputTokens: 0 }], prices),
  3: () => costByModel([{ model: "claude-opus-5-5", inputTokens: 0, outputTokens: 250000 }, { model: "claude-opus-5-5", inputTokens: 100000, outputTokens: 0 }], prices),
  4: () => costByModel([], prices),
});
