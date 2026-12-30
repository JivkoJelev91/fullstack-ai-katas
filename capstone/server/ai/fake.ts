// The fake model and the fake embedder: free, no key, and the tests always get the same answer.
import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";

type Options = Parameters<MockLanguageModelV4["doGenerate"]>[0];

function answerTo(options: Options): string {
  const last = options.prompt.findLast((message) => message.role === "user");
  const text = last?.role === "user" ? last.content.map((part) => (part.type === "text" ? part.text : "")).join("") : "";
  return `I am the fake model. You wrote: "${text}"`;
}

const usage = {
  inputTokens: { total: 10, noCache: 10, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 10, text: 10, reasoning: 0 },
};
const finishReason = { unified: "stop" as const, raw: "stop" };

export const fakeModel = new MockLanguageModelV4({
  doGenerate: async (options) => ({ content: [{ type: "text", text: answerTo(options) }], finishReason, usage, warnings: [] }),
  // Word by word with a short wait, so you see the streaming on the screen.
  doStream: async (options) => ({
    stream: simulateReadableStream({
      chunkDelayInMs: 60,
      chunks: [
        { type: "text-start" as const, id: "1" },
        ...answerTo(options).split(/(?<= )/).map((delta) => ({ type: "text-delta" as const, id: "1", delta })),
        { type: "text-end" as const, id: "1" },
        { type: "finish" as const, finishReason, usage },
      ],
    }),
  }),
});

/** Every word adds 1 at its own place, so texts with common words are close. It knows nothing about meaning. */
export function fakeVector(text: string): number[] {
  const vector = new Array<number>(256).fill(0);
  for (const word of text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
    let place = 0;
    for (const char of word) place = (place * 31 + char.codePointAt(0)!) % vector.length;
    vector[place]! += 1;
  }
  return vector;
}
