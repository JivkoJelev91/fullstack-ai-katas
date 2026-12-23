import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";

type GenerateResult = Awaited<ReturnType<MockLanguageModelV4["doGenerate"]>>;
type Options = Parameters<MockLanguageModelV4["doGenerate"]>[0];
/** One answer of a fake model: fixed, or worked out from the request (`call` counts from 1). */
type Answer = GenerateResult | ((options: Options, call: number) => GenerateResult);

const usageOf = (input: number, output: number): GenerateResult["usage"] => ({
  inputTokens: { total: input, noCache: input, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: output, text: output, reasoning: 0 },
});

/** A model answer with text (10 input + 5 output tokens, unless given). */
export function text(content: string, tokens: { input: number; output: number } = { input: 10, output: 5 }): GenerateResult {
  return { content: [{ type: "text", text: content }], finishReason: { unified: "stop", raw: "stop" }, usage: usageOf(tokens.input, tokens.output), warnings: [] };
}

/** A model answer that asks for a tool (and writes `say` before it, if given). */
export function toolCall(toolName: string, input: unknown, say?: string): GenerateResult {
  return {
    content: [
      ...(say === undefined ? [] : [{ type: "text" as const, text: say }]),
      { type: "tool-call", toolCallId: `call_${toolName}_${JSON.stringify(input)}`, toolName, input: JSON.stringify(input) },
    ],
    finishReason: { unified: "tool-calls", raw: "tool-calls" },
    usage: usageOf(10, 5),
    warnings: [],
  };
}

/** The messages the model got, in a short form: [{ role, content }] with the text of every message. */
export function promptOf(options: Pick<Options, "prompt">): Array<{ role: string; content: string }> {
  return options.prompt.map((message) => ({
    role: message.role,
    content:
      typeof message.content === "string"
        ? message.content
        : message.content.map((part) => ("text" in part ? part.text : part.type === "tool-result" ? JSON.stringify(part.output) : `[${part.type}]`)).join(""),
  }));
}

/**
 * Answers `answer` only when the model gets exactly these messages; otherwise it answers
 * "the model got: [...]", so a wrong request shows up in the OUTPUT.
 */
export function whenPrompt(expected: Array<{ role: string; content: string }>, answer: GenerateResult): Answer {
  return (options) => {
    const got = promptOf(options);
    return JSON.stringify(got) === JSON.stringify(expected) ? answer : text(`the model got: ${JSON.stringify(got)}`);
  };
}

/** Answers with text made from the result of the last tool that ran (what the tool returned, as an object). */
export function fromToolResult(write: (result: any) => string): Answer {
  return (options) => {
    const parts = options.prompt.flatMap((message) => (message.role === "tool" ? message.content : []));
    const last = parts.filter((part) => part.type === "tool-result").at(-1);
    const output = last && "output" in last ? last.output : undefined;
    const value = output && typeof output === "object" && "value" in output ? output.value : output;
    return text(write(value));
  };
}

/** A fake AI SDK model that plays back the answers in order (the last one repeats). */
export function sdkModel(...answers: Answer[]) {
  let index = 0;
  return new MockLanguageModelV4({
    doGenerate: async (options) => {
      const call = ++index;
      const answer = answers[Math.min(call - 1, answers.length - 1)]!;
      return typeof answer === "function" ? answer(options, call) : answer;
    },
  });
}

/**
 * A fake AI SDK model that streams the given pieces of text.
 * With `whenPromptHas`, it streams them only when the user's message is that text; otherwise it streams "the model got: ...".
 */
export function sdkStreamModel(...pieces: string[]) {
  return streamModel(pieces);
}
export function sdkStreamModelWhen(whenPromptHas: string, ...pieces: string[]) {
  return streamModel(pieces, whenPromptHas);
}

function streamModel(pieces: string[], whenPromptHas?: string) {
  return new MockLanguageModelV4({
    doStream: async (options) => {
      const user = promptOf(options).filter((message) => message.role === "user").map((message) => message.content).join(" ");
      const send = whenPromptHas === undefined || user === whenPromptHas ? pieces : [`the model got: ${JSON.stringify(user)}`];
      return {
        stream: simulateReadableStream({
          chunks: [
            { type: "text-start" as const, id: "1" },
            ...send.map((delta) => ({ type: "text-delta" as const, id: "1", delta })),
            { type: "text-end" as const, id: "1" },
            { type: "finish" as const, finishReason: { unified: "stop" as const, raw: "stop" }, usage: usageOf(10, 5) },
          ],
        }),
      };
    },
  });
}
