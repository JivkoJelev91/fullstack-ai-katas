import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";

type GenerateResult = Awaited<ReturnType<MockLanguageModelV4["doGenerate"]>>;

const usage: GenerateResult["usage"] = {
  inputTokens: { total: 10, noCache: 10, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 5, text: 5, reasoning: 0 },
};

/** A model answer with text (10 input + 5 output tokens). */
export function text(content: string): GenerateResult {
  return { content: [{ type: "text", text: content }], finishReason: { unified: "stop", raw: "stop" }, usage, warnings: [] };
}

/** A model answer that asks for a tool. */
export function toolCall(toolName: string, input: unknown): GenerateResult {
  return {
    content: [{ type: "tool-call", toolCallId: "call_1", toolName, input: JSON.stringify(input) }],
    finishReason: { unified: "tool-calls", raw: "tool-calls" },
    usage,
    warnings: [],
  };
}

/** A fake AI SDK model that plays back the answers in order (the last one repeats). */
export function sdkModel(...answers: GenerateResult[]) {
  let index = 0;
  return new MockLanguageModelV4({ doGenerate: async () => answers[Math.min(index++, answers.length - 1)]! });
}

/** A fake AI SDK model that streams the given pieces of text. */
export function sdkStreamModel(...pieces: string[]) {
  return new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          { type: "text-start" as const, id: "1" },
          ...pieces.map((delta) => ({ type: "text-delta" as const, id: "1", delta })),
          { type: "text-end" as const, id: "1" },
          { type: "finish" as const, finishReason: { unified: "stop" as const, raw: "stop" }, usage },
        ],
      }),
    }),
  });
}
