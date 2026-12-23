// The fake judge of the examples in task17.md (used by try.ts and the tests). You don't change this file.
import type { LLMClient } from "../../ai/shared/llm";

/**
 * A judge model that writes `text`, but only when it gets one user message that contains both `answer` and `rule`.
 * Anything else → it writes "the model got: <the messages>", so a wrong message shows up in the error your judge throws.
 */
export function judgeWrites(answer: string, rule: string, text: string): LLMClient {
  return {
    async complete(request) {
      const [message, ...rest] = request.messages;
      const ok = rest.length === 0 && message?.role === "user" && message.content.includes(answer) && message.content.includes(rule);
      return { text: ok ? text : `the model got: ${JSON.stringify(request.messages)}`, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
    },
  };
}
