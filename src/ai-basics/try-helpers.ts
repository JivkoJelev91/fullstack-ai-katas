// Used by the try.ts files: runs your function and prints what it returned, without the tests.
import { inspect } from "node:util";
import type { LLMClient } from "../ai/shared/llm";
import type { ToolCall, ToolChatModel, ToolChatResponse } from "../agents/shared/tool-chat";

const show = (value: unknown) => (typeof value === "string" ? JSON.stringify(value) : inspect(value, { depth: null, colors: false }));

/** Runs your function once and prints OUTPUT (or the error it threw) and EXPECTED. */
export async function tryIt(run: () => unknown, expected: unknown): Promise<void> {
  try {
    console.log("OUTPUT:  ", show(await run()));
  } catch (error) {
    console.log("THROWS:  ", error instanceof Error ? `${error.name}: ${error.message}` : show(error));
  }
  console.log("EXPECTED:", typeof expected === "string" && expected.startsWith("throws") ? expected : show(expected));
  console.log();
}

/** A fake model: answers with the given texts in order (the last one repeats) and prints what it got. */
export function fakeLLM(...answers: string[]): LLMClient {
  let index = 0;
  return {
    async complete(request) {
      const text = answers[Math.min(index++, answers.length - 1)] ?? "";
      console.log(`(the model got ${show(request.messages)} and answers ${show(text)})`);
      return { text, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
    },
  };
}

/** A fake tool-calling model: answers with the given messages in order (the last one repeats) and prints what it got. */
export function fakeToolModel(...answers: Array<{ content: string; toolCalls?: ToolCall[] }>): ToolChatModel {
  let index = 0;
  return {
    async chat(request) {
      const answer = answers[Math.min(index++, answers.length - 1)]!;
      console.log(`(the model got ${show(request.messages)} and answers ${show(answer)})`);
      const response: ToolChatResponse = { message: { role: "assistant", ...answer }, usage: { inputTokens: 50, outputTokens: 10 } };
      return response;
    },
  };
}
