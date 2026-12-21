// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:5   Example 2: npm run try:ai:5 2   (for F5, change the number after tryExample)
import type { LLMClient } from "../shared/llm";
import { fakeLLM, tryExample } from "../../ai-basics/try-helpers";
import { askAny } from "./task5";

const broken = (message: string): LLMClient => ({
  async complete() {
    throw new Error(message);
  },
});

await tryExample(1, {
  1: () => askAny("How?", [broken("A"), fakeLLM("Hello")]),
  2: () => askAny("Why?", [broken("A"), broken("B"), fakeLLM("Third")]),
  3: () => askAny("When?", [broken("A"), broken("B")]),
});
