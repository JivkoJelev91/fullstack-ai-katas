// Used by the try.ts files: runs your function and prints what it returned, without the tests.
import { inspect } from "node:util";
import type { LLMClient } from "../ai/shared/llm";
import type { ToolCall, ToolChatModel, ToolChatResponse } from "../agents/shared/tool-chat";

const show = (value: unknown) => (typeof value === "string" ? JSON.stringify(value) : inspect(value, { depth: null, colors: false }));

/** Runs your function once. Prints only your own console.log, and the error if it throws. */
export async function tryIt(run: () => unknown, _expected?: unknown): Promise<void> {
  try {
    await run();
  } catch (error) {
    // print the error and the line in your file where it happened
    const stack = error instanceof Error ? (error.stack ?? "") : "";
    const line = stack.split("\n").find((l) => /task\d+\.ts:\d+/.test(l));
    console.error(`ERROR: ${error instanceof Error ? `${error.name}: ${error.message}` : show(error)}`);
    if (line) console.error(line);
  }
}

/** Runs one example: the number after the command (npm run try:ai:6 2), or `number` when there is none (F5). */
export async function tryExample(number: number, examples: Record<number, () => unknown>): Promise<void> {
  const chosen = process.argv[2] ?? String(number);
  const run = examples[Number(chosen)];
  if (!run) return console.error(`ERROR: there is no Example ${chosen}. Choose one of: ${Object.keys(examples).join(", ")}`);
  await tryIt(run);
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
