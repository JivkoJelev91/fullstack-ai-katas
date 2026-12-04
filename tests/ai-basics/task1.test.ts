import { describe, expect, it } from "vitest";
import type { ChatMessage } from "../../src/ai/shared/llm";
import { buildMessages } from "../../src/ai-basics/task1/task1";

const history: ChatMessage[] = [
  { role: "user", content: "Hi" },
  { role: "assistant", content: "Hello!" },
];

describe("BASIC-001", () => {
  it("returns system, history, question in this order", () => {
    expect(buildMessages("Be short.", history, "What is RAG?")).toEqual([
      { role: "system", content: "Be short." },
      { role: "user", content: "Hi" },
      { role: "assistant", content: "Hello!" },
      { role: "user", content: "What is RAG?" },
    ]);
  });

  it("works with an empty history", () => {
    expect(buildMessages("Be short.", [], "Hi")).toEqual([
      { role: "system", content: "Be short." },
      { role: "user", content: "Hi" },
    ]);
  });

  it("does not change the history array", () => {
    const copy = [...history];
    buildMessages("Be short.", copy, "What is RAG?");
    expect(copy, "history must stay as it was").toEqual(history);
  });

  it.each([1, 3, 4, 6])("keeps the order of %d old messages", (count) => {
    const old = Array.from({ length: count }, (_, i): ChatMessage => ({ role: i % 2 ? "assistant" : "user", content: "message " + i }));
    expect(buildMessages("Be short.", old, "Next?")).toEqual([{ role: "system", content: "Be short." }, ...old, { role: "user", content: "Next?" }]);
  });
});
