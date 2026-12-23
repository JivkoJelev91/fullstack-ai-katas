import { describe, expect, it } from "vitest";
import { answerFromSources } from "../../src/ai-basics/task11/task11";
import { reply, scriptedLLM, whenGets } from "../support/mock-llm";

// The tests check only what answerFromSources returns. The fake model answers only to the right message;
// any other message → it answers "the model got: ...", so a wrong message shows up in OUTPUT.
const user = (content: string) => ({ messages: [{ role: "user" as const, content }] });

describe("BASIC-011", () => {
  it("1. Example 1: two sources", async () => {
    const message = "[1] Refunds take 5 days.\n[2] Refunds are free.\n\nQuestion: How long do refunds take?";
    const { llm } = scriptedLLM(whenGets(user(message), "5 days [1]"));
    expect(await answerFromSources("How long do refunds take?", ["Refunds take 5 days.", "Refunds are free."], llm)).toBe("5 days [1]");
  });

  it("2. Example 2: no sources", async () => {
    const { llm } = scriptedLLM(reply("5 days [1]"));
    expect(await answerFromSources("How long do refunds take?", [], llm)).toBe("I don't know.");
  });

  it.each([
    [3, ["One."], "[1] One.\n\nQuestion: Why?"],
    [4, ["One.", "Two.", "Three."], "[1] One.\n[2] Two.\n[3] Three.\n\nQuestion: Why?"],
  ])("%d. the message for the sources %j", async (_n, list, content) => {
    const { llm } = scriptedLLM(whenGets(user(content), "Because."));
    expect(await answerFromSources("Why?", list, llm)).toBe("Because.");
  });

  it("5. calls the model only once", async () => {
    const { llm } = scriptedLLM(reply("first answer"), reply("second answer"));
    expect(await answerFromSources("Why?", ["One."], llm)).toBe("first answer");
  });

  it("6. knows nothing without sources, whatever the question is", async () => {
    const { llm } = scriptedLLM(reply("42"));
    expect([await answerFromSources("", [], llm), await answerFromSources("Why?", [], llm)]).toEqual(["I don't know.", "I don't know."]);
  });
});
