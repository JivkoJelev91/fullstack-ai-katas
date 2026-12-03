import { describe, expect, it } from "vitest";
import { answerFromSources } from "../../src/ai-basics/task11/task11";
import { reply, scriptedLLM } from "../support/mock-llm";

const question = "How long do refunds take?";
const sources = ["Refunds take 5 days.", "Refunds are free."];

describe("BASIC-011", () => {
  it("returns the model's answer", async () => {
    const { llm } = scriptedLLM(reply("5 days [1]"));
    expect(await answerFromSources(question, sources, llm)).toBe("5 days [1]");
  });

  it("sends the numbered sources and the question", async () => {
    const { llm, calls } = scriptedLLM(reply("5 days [1]"));
    await answerFromSources(question, sources, llm);
    expect(calls[0]!.messages).toEqual([
      { role: "user", content: "[1] Refunds take 5 days.\n[2] Refunds are free.\n\nQuestion: How long do refunds take?" },
    ]);
  });

  it("does not call the model when there are no sources", async () => {
    const { llm, complete } = scriptedLLM(reply("10 days"));
    expect(await answerFromSources(question, [], llm)).toBe("I don't know.");
    expect(complete).not.toHaveBeenCalled();
  });
});
