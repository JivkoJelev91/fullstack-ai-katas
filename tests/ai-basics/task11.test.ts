import { describe, expect, it } from "vitest";
import { answerFromSources } from "../../src/ai-basics/task11/task11";
import { reply, scriptedLLM, whenGets } from "../support/mock-llm";

// Tests 1-4 are the examples in task11.md, with the same data. Every test checks only what answerFromSources returns.
// The fake model answers only to the right message; any other message → it answers "the model got: ...", so a wrong message shows up in OUTPUT.
// npm run test:basics:11 1 runs only test 1; npm run try:basics:11 1 runs the same call without the tests.
const user = (content: string) => ({ messages: [{ role: "user" as const, content }] });

describe("BASIC-011", () => {
  it("1. Example 1: 2 sources", async () => {
    const { llm } = scriptedLLM(whenGets(user("[1] Refunds take 5 days.\n[2] Refunds are free.\n\nQuestion: How long do refunds take?"), "5 days [1]"));
    expect(await answerFromSources("How long do refunds take?", ["Refunds take 5 days.", "Refunds are free."], llm)).toBe("5 days [1]");
  });

  it("2. Example 2: no sources → I don't know.", async () => {
    const { llm } = scriptedLLM(reply("5 days [1]"));
    expect(await answerFromSources("How long do refunds take?", [], llm)).toBe("I don't know.");
  });

  it("3. Example 3: 1 source", async () => {
    const { llm } = scriptedLLM(whenGets(user("[1] Shipping is free over 50 EUR.\n\nQuestion: Is shipping free?"), "Yes, over 50 EUR [1]"));
    expect(await answerFromSources("Is shipping free?", ["Shipping is free over 50 EUR."], llm)).toBe("Yes, over 50 EUR [1]");
  });

  it("4. Example 4: 3 sources", async () => {
    const { llm } = scriptedLLM(whenGets(user("[1] The office is in Sofia.\n[2] It opens at 9.\n[3] Parking is free.\n\nQuestion: Where is the office?"), "In Sofia [1]"));
    expect(await answerFromSources("Where is the office?", ["The office is in Sofia.", "It opens at 9.", "Parking is free."], llm)).toBe("In Sofia [1]");
  });
});
