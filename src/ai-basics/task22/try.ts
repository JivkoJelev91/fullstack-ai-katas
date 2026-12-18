// Runs your function with the example from task22.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:22   (change the data below to try other cases)
import type { CompletionResponse, LLMClient } from "../../ai/shared/llm";
import { tryIt } from "../try-helpers";
import { askUntilDone } from "./task22";

// A fake model: answers with these in order and prints what it got.
const answers: CompletionResponse[] = [
  { text: "Paris is the capital", stopReason: "max_tokens", usage: { inputTokens: 10, outputTokens: 50 } },
  { text: " of France.", stopReason: "end", usage: { inputTokens: 20, outputTokens: 4 } },
];
let index = 0;
const llm: LLMClient = {
  async complete(request) {
    const answer = answers[Math.min(index++, answers.length - 1)]!;
    console.log(`(the model got ${JSON.stringify(request)} and answers ${JSON.stringify(answer.text)}, ${answer.stopReason})`);
    return answer;
  },
};

await tryIt(() => askUntilDone(llm, "Tell me about Paris."), "Paris is the capital of France.");
