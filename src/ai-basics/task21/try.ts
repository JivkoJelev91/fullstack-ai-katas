// Runs your function with one example from task21.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:21   Example 2: npm run try:basics:21 2   (for F5, change the number after tryExample)
import { fakeLLM, tryExample } from "../try-helpers";
import { cachedAsk } from "./task21";

await tryExample(1, {
  1: () => cachedAsk("How long?", new Map<string, string>(), fakeLLM("5 days")),
  2: () => cachedAsk("How long?", new Map([["How long?", "old"]]), fakeLLM("new")),
});
