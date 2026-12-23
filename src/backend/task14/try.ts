// Runs your function with one example from task14.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:14   Example 2: npm run try:backend:14 2   (for F5, change the number after tryExample)
import { realOr, tryExample } from "../../ai-basics/try-helpers";
import { ask } from "./task14";

// The fake model answers "Hello!" and every call costs 3 cents.
const llm = realOr({
  async complete() {
    return { text: "Hello!", usage: { inputTokens: 1, outputTokens: 2 }, stopReason: "end" };
  },
});

// A fake model whose answer has the given tokens (costOf = inputTokens + outputTokens).
const model = (text: string, inputTokens: number, outputTokens: number) =>
  realOr({
    async complete() {
      return { text, usage: { inputTokens, outputTokens }, stopReason: "end" };
    },
  });

// Every call is printed as "--- <who>, call N ---" and then its OUTPUT, or the error it throws.
async function calls(steps: Array<[string, () => Promise<string>]>) {
  for (const [i, [who, run]] of steps.entries()) {
    console.log(`--- ${who}, call ${i + 1} ---`);
    try {
      console.log("OUTPUT:", await run());
    } catch (error) {
      console.log("OUTPUT: throws", String(error));
    }
  }
}

// 1-5 are the examples in task14.md; every number is also the test with that number (npm run test:backend:14 4).
const big = model("Hello!", 2, 3); // costOf = 5
const s = (entries: Array<[string, number]>) => new Map(entries);
const repeat = (n: number, who: string, run: () => Promise<string>) => Array.from({ length: n }, () => [who, run] as [string, () => Promise<string>]);

await tryExample(1, {
  1: () => ask("ann", "Hi", llm, s([["ann", 1]]), 5),
  2: () => ask("ann", "Hi", llm, s([["ann", 4]]), 5),
  3: () => ask("ann", "Hi", llm, s([["ann", 5]]), 5),
  4: () => { const spent = s([["ann", 1]]); return calls(repeat(3, "ann", () => ask("ann", "Hi", llm, spent, 5))); },
  5: () => ask("bob", "Hi", llm, s([["ann", 5]]), 5),
  6: () => ask("ann", "Hi", llm, s([["ann", 6]]), 5),
  7: () => ask("ann", "What is RAG?", model("RAG means search, then answer.", 1, 2), s([["ann", 1]]), 5),
  8: () => { const spent = s([["ann", 0]]); return calls(repeat(3, "ann", () => ask("ann", "Hi", llm, spent, 5))); },
  9: () => { const spent = s([["ann", 5]]); return calls(repeat(3, "bob", () => ask("bob", "Hi", llm, spent, 5))); },
  10: () => {
    const spent = s([["ann", 1], ["bob", 2]]);
    const as = (who: string): [string, () => Promise<string>] => [who, () => ask(who, "Hi", llm, spent, 5)];
    return calls([as("ann"), as("bob"), as("ann"), as("bob")]);
  },
  11: () => { const spent = s([["ann", 1]]); return calls(repeat(2, "ann", () => ask("ann", "Hi", big, spent, 5))); },
  12: () => ask("ann", "Hi", llm, s([["bob", 1]]), 0),
});
