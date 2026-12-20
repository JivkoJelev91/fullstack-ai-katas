// Used by the try.ts files: runs your function and prints what it returned, without the tests.
import { inspect } from "node:util";
import type { LLMClient } from "../ai/shared/llm";
import type { ToolCall, ToolChatModel, ToolChatResponse } from "../agents/shared/tool-chat";

const show = (value: unknown) => (typeof value === "string" ? JSON.stringify(value) : inspect(value, { depth: null, colors: false }));

/** Runs your function once. Only your own console.log is printed. */
export async function tryIt(run: () => unknown, _expected?: unknown): Promise<void> {
  try {
    await run();
  } catch {
    // only your own console.log is shown; run the tests to see errors
  }
}

/** A fake model: answers with the given texts in order (the last one repeats)  */
export function fakeLLM(...answers: string[]): LLMClient {
  let index = 0;
  return {
    async complete(request) {
      const text = answers[Math.min(index++, answers.length - 1)] ?? "";
      return { text, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
    },
  };
}

/** A fake tool-calling model: answers with the given messages in order (the last one repeats)  */
export function fakeToolModel(...answers: Array<{ content: string; toolCalls?: ToolCall[] }>): ToolChatModel {
  let index = 0;
  return {
    async chat(request) {
      const answer = answers[Math.min(index++, answers.length - 1)]!;
      const response: ToolChatResponse = { message: { role: "assistant", ...answer }, usage: { inputTokens: 50, outputTokens: 10 } };
      return response;
    },
  };
}
