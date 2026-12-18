import { describe, expect, it } from "vitest";
import type { ChatMessage } from "../../src/ai/shared/llm";
import { buildMessages, MAX_HISTORY, trimHistory } from "../../src/real-work/shop-assistant/history";

const chat = (n: number): ChatMessage[] => Array.from({ length: n }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: `m${i + 1}` }));

describe("WORK-003", () => {
  it("keeps the last max messages, in order", () => {
    expect(trimHistory(chat(6), 3).map((m) => m.content)).toEqual(["m4", "m5", "m6"]);
  });

  it("still works: keeps all messages when there are max or fewer", () => {
    expect(trimHistory(chat(3), 3).map((m) => m.content)).toEqual(["m1", "m2", "m3"]);
    expect(trimHistory(chat(2), 3).map((m) => m.content)).toEqual(["m1", "m2"]);
  });

  it("still works: doesn't change the array it gets", () => {
    const history = chat(6);
    trimHistory(history, 3);
    expect(history.map((m) => m.content)).toEqual(["m1", "m2", "m3", "m4", "m5", "m6"]);
  });

  it("buildMessages with 40 messages: system + last 10 + question", () => {
    expect(MAX_HISTORY).toBe(10);
    const messages = buildMessages("SYS", chat(40), "new?");
    expect(messages).toHaveLength(12);
    expect(messages[0]).toEqual({ role: "system", content: "SYS" });
    expect(messages.slice(1, 11).map((m) => m.content)).toEqual(chat(40).slice(-10).map((m) => m.content));
    expect(messages[11]).toEqual({ role: "user", content: "new?" });
  });
});
