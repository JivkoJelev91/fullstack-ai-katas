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

await tryExample(1, {
  1: () => ask("ann", "Hi", llm, new Map(), 5),
  2: () => ask("ann", "Hi", llm, new Map([["ann", 4]]), 5),
  3: () => ask("ann", "Hi", llm, new Map([["ann", 5]]), 5),
});
