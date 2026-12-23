// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:5   Example 2: npm run try:ai:5 2   (for F5, change the number after tryExample)
import type { LLMClient } from "../shared/llm";
import { fakeLLM, tryExample } from "../../ai-basics/try-helpers";
import { askAny } from "./task5";

// The models of the examples. `name` and `does` are only there so console.log(models[i]) shows them.
const answers = (name: string, text: string): LLMClient => Object.assign({ name, does: `answers "${text}"` }, fakeLLM(text));
const throws = (name: string, message: string): LLMClient => ({
  name,
  does: `throws Error("${message}")`,
  async complete() {
    throw new Error(message);
  },
}) as LLMClient;

await tryExample(1, {
  1: () => askAny("How?", [throws("modelA", "A"), answers("modelB", "Hello")]),
  2: () => askAny("Hi?", [answers("modelC", "Hi there"), answers("modelD", "Hey")]),
  3: () => askAny("Why?", [throws("modelE", "E"), throws("modelF", "F"), answers("modelG", "Third")]),
  4: () => askAny("When?", [throws("modelH", "H"), throws("modelI", "I")]),
});
