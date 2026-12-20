// Runs your function with Example 1 from task5.md, without the tests. Only your console.log is shown.
// Run it: npm run try:ai:5   (change the data below to try other cases)
import type { LLMClient } from "../shared/llm";
import { fakeLLM, tryIt } from "../../ai-basics/try-helpers";
import { askAny } from "./task5";

const broken: LLMClient = {
  async complete() {
    throw new Error("A");
  },
};

await tryIt(() => askAny("How?", [broken, fakeLLM("Hello")]));
