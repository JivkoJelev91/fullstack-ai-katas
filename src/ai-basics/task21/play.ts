// Asks the questions of an example one after another, with one cache and one fake model (used by try.ts and the tests).
// You don't change this file.
import type { LLMClient } from "../../ai/shared/llm";
import { cachedAsk } from "./task21";

/**
 * The cache starts with `start` (question → answer). The model answers from `table` (question → answer),
 * but only when it gets exactly one user message with the question; otherwise it answers "the model got: <the messages>".
 * It adds to every answer which call it was: "5 days (call 1)".
 * Returns what every call of cachedAsk returned, in order.
 */
export async function play(start: Array<[string, string]>, questions: string[], table: Record<string, string>, wrap = (llm: LLMClient) => llm) {
  const cache = new Map(start);
  let calls = 0;
  const llm = wrap({
    async complete(request) {
      const [message, ...rest] = request.messages;
      const ok = rest.length === 0 && message?.role === "user" && message.content in table;
      calls++;
      const text = ok ? `${table[message.content]} (call ${calls})` : `the model got: ${JSON.stringify(request.messages)}`;
      return { text, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
    },
  });
  const answers: string[] = [];
  for (const question of questions) answers.push(await cachedAsk(question, cache, llm));
  return answers;
}
