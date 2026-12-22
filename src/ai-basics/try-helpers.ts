// Used by the try.ts files: runs your function and prints what it returned, without the tests.
import { inspect } from "node:util";
import type { LLMClient } from "../ai/shared/llm";
import { OLLAMA_MODEL, ollama, ollamaProblem } from "../ai/shared/ollama";
import type { ToolCall, ToolChatModel, ToolChatResponse } from "../agents/shared/tool-chat";

const show = (value: unknown) => (typeof value === "string" ? JSON.stringify(value) : inspect(value, { depth: null, colors: false }));

// npm run try:basics:5 2 real  ->  Example 2 with the local model instead of the fake one
const args = process.argv.slice(2);
const wantsReal = args.includes("real");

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
  const chosen = args.find((arg) => arg !== "real") ?? String(number);
  const run = examples[Number(chosen)];
  if (!run) return console.error(`ERROR: there is no Example ${chosen}. Choose one of: ${Object.keys(examples).join(", ")}`);
  await tryIt(run);
}

let checked: Promise<boolean> | undefined;

/** Checks for the local model once and prints which model answers. */
function realIsReady(): Promise<boolean> {
  checked ??= ollamaProblem().then((problem) => {
    console.log(problem ? `MODEL: fake (${problem})` : `MODEL: ${OLLAMA_MODEL}`);
    return problem === null;
  });
  return checked;
}

/** With "real" in the command: the local model, or the fake one when there is no local model. */
export function realOr(fake: LLMClient): LLMClient {
  if (!wantsReal) return fake;
  return {
    async complete(request) {
      return (await realIsReady()) ? ollama.complete(request) : fake.complete(request);
    },
  };
}

/** A fake model: answers with the given texts in order (the last one repeats)  */
export function fakeLLM(...answers: string[]): LLMClient {
  let index = 0;
  return realOr({
    async complete(request) {
      const text = answers[Math.min(index++, answers.length - 1)] ?? "";
      return { text, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
    },
  });
}

/** A fake tool-calling model: answers with the given messages in order (the last one repeats)  */
export function fakeToolModel(...answers: Array<{ content: string; toolCalls?: ToolCall[] }>): ToolChatModel {
  if (wantsReal) console.log("MODEL: fake (this task has no real model yet)");
  let index = 0;
  return {
    async chat(request) {
      const answer = answers[Math.min(index++, answers.length - 1)]!;
      const response: ToolChatResponse = { message: { role: "assistant", ...answer }, usage: { inputTokens: 50, outputTokens: 10 } };
      return response;
    },
  };
}
