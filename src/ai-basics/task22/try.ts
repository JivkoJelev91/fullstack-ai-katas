// Runs your function with one example from task22.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:22   Example 2: npm run try:basics:22 2   (for F5, change the number after tryExample)
import type { CompletionResponse, LLMClient } from "../../ai/shared/llm";
import { realOr, tryExample } from "../try-helpers";
import { askUntilDone } from "./task22";

const cut = (text: string): CompletionResponse => ({ text, stopReason: "max_tokens", usage: { inputTokens: 10, outputTokens: 50 } });
const end = (text: string): CompletionResponse => ({ text, stopReason: "end", usage: { inputTokens: 20, outputTokens: 4 } });

// A fake model: answers with these in order and prints what it got.
const model = (...answers: CompletionResponse[]): LLMClient => {
  let index = 0;
  return realOr({
    async complete(request) {
      const answer = answers[Math.min(index++, answers.length - 1)]!;
      console.log(`(the model got ${JSON.stringify(request)} and answers ${JSON.stringify(answer.text)}, ${answer.stopReason})`);
      return answer;
    },
  });
};

await tryExample(1, {
  1: () => askUntilDone(model(cut("Paris is the capital"), end(" of France.")), "Tell me about Paris."),
  2: () => askUntilDone(model(end("Done.")), "Q"),
  3: () => askUntilDone(model(cut("a"), cut("b"), cut("c"), end("d")), "Letters"),
});
