// Used by the try.ts files: runs your function and prints what it returned, without the tests.
import { inspect, isDeepStrictEqual } from "node:util";
import type { LLMClient } from "../ai/shared/llm";
import { OLLAMA_MODEL, ollama, ollamaProblem, ollamaTools } from "../ai/shared/ollama";
import type { ToolCall, ToolChatModel, ToolChatResponse, ToolSpec } from "../agents/shared/tool-chat";

const show = (value: unknown) => (typeof value === "string" ? JSON.stringify(value) : inspect(value, { depth: null, colors: false }));

// npm run try:basics:5 2 real  ->  Example 2 with the local model instead of the fake one
const args = process.argv.slice(2);
export const wantsReal = args.includes("real");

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

/** Like tryExample, for a route: sends the request of one example and prints your logs and the response as OUTPUT. */
export async function tryRequest(number: number, examples: Record<number, () => Promise<{ status: number; body: unknown }>>): Promise<void> {
  const show = (run: () => Promise<{ status: number; body: unknown }>) => async () => {
    let timer: NodeJS.Timeout | undefined;
    const noAnswer = new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), 5000); });
    const response = await Promise.race([run(), noAnswer]);
    clearTimeout(timer);
    if (response) return console.log(`OUTPUT: ${response.status} ${JSON.stringify(response.body)}`);
    console.log("OUTPUT: no response. Your route has not answered yet: there is no res.status(...).json(...).");
    process.exit(); // the request is still waiting, so the program would not end by itself
  };
  await tryExample(number, Object.fromEntries(Object.entries(examples).map(([key, run]) => [key, show(run)])));
}

let checked: Promise<boolean> | undefined;

/** Checks for the local model once and prints which model answers. */
export function realIsReady(): Promise<boolean> {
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

/** The same for a tool-calling model. `specs` describe the tools when the task itself sends none. */
export function realToolsOr(fake: ToolChatModel, specs: ToolSpec[] = []): ToolChatModel {
  if (!wantsReal) return fake;
  return {
    async chat(request) {
      if (!(await realIsReady())) return fake.chat(request);
      return ollamaTools.chat({ ...request, tools: request.tools.length ? request.tools : specs });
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

/**
 * A fake model like the one in the tests: answers `text` only when it gets exactly `messages` (and the other `fields`, like model or maxTokens).
 * Any other messages → it answers "the model got: <the messages>", so a wrong message shows up in what your function returns.
 */
export function fakeLLMWhen(messages: Array<{ role: string; content: string }>, text: string, fields: Record<string, unknown> = {}): LLMClient {
  return realOr({
    async complete(request) {
      const expected = { ...fields, messages };
      const got = Object.fromEntries(Object.keys(expected).map((key) => [key, request[key as keyof typeof request]]));
      const same = isDeepStrictEqual(JSON.parse(JSON.stringify(got)), JSON.parse(JSON.stringify(expected)));
      return { text: same ? text : `the model got: ${JSON.stringify(got)}`, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
    },
  });
}

type ToolAnswer = { content: string; toolCalls?: ToolCall[] };

/**
 * A fake tool-calling model like the one in the tests: answers the steps in order (the last one repeats).
 * `specs` describe the tools only for the real model ("real" in the command).
 * A step { when: messages, tools?, answer } answers only when the model gets exactly these messages (and these tools, when given);
 * any other messages → it answers the text "the model got: <the messages>".
 */
export function fakeToolModelWhen(steps: Array<ToolAnswer | { when: unknown[]; tools?: unknown[]; answer: ToolAnswer }>, specs: ToolSpec[] = []): ToolChatModel {
  let index = 0;
  return realToolsOr({
    async chat(request) {
      const step = steps[Math.min(index++, steps.length - 1)]!;
      let answer: ToolAnswer;
      if ("when" in step) {
        const got = JSON.stringify(request.messages);
        const same = (a: unknown, b: unknown) => isDeepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
        if (!same(request.messages, step.when)) answer = { content: `the model got: ${got}` };
        else if (step.tools && !same(request.tools, step.tools)) answer = { content: `the model got the tools: ${JSON.stringify(request.tools)}` };
        else answer = step.answer;
      } else answer = step;
      const response: ToolChatResponse = { message: { role: "assistant", ...structuredClone(answer) }, usage: { inputTokens: 50, outputTokens: 10 } };
      return response;
    },
  }, specs);
}

/** A fake tool-calling model: answers with the given messages in order (the last one repeats)  */
export function fakeToolModel(...answers: Array<{ content: string; toolCalls?: ToolCall[] }>): ToolChatModel {
  let index = 0;
  return realToolsOr({
    async chat() {
      const answer = answers[Math.min(index++, answers.length - 1)]!;
      const response: ToolChatResponse = { message: { role: "assistant", ...answer }, usage: { inputTokens: 50, outputTokens: 10 } };
      return response;
    },
  });
}
