import { describe, expect, it } from "vitest";
import { askAny } from "../../src/ai/task5/task5";
import type { LLMClient } from "../../src/ai/shared/llm";
import { reply } from "../support/mock-llm";

// Tests 1-4 are the examples in task5.md, with the same data. Every test checks only what askAny returns or throws.
// npm run test:ai:5 4 runs only test 4; npm run try:ai:5 4 runs the same call without the tests.
const answers = (name: string, text: string) =>
  ({ name, does: `answers "${text}"`, complete: async () => reply(text) }) as LLMClient;
const throws = (name: string, message: string) =>
  ({ name, does: `throws Error("${message}")`, complete: async () => { throw new Error(message); } }) as LLMClient;

describe("AI-005", () => {
  it("1. Example 1: modelA throws, modelB answers \"Hello\" → \"Hello\"", async () => {
    expect(await askAny("How?", [throws("modelA", "A"), answers("modelB", "Hello")])).toBe("Hello");
  });

  it("2. Example 2: modelC answers \"Hi there\", modelD answers \"Hey\" → \"Hi there\"", async () => {
    expect(await askAny("Hi?", [answers("modelC", "Hi there"), answers("modelD", "Hey")])).toBe("Hi there");
  });

  it("3. Example 3: modelE and modelF throw, modelG answers \"Third\" → \"Third\"", async () => {
    expect(await askAny("Why?", [throws("modelE", "E"), throws("modelF", "F"), answers("modelG", "Third")])).toBe("Third");
  });

  it("4. Example 4: modelH and modelI throw → throws Error(\"I\")", async () => {
    await expect(askAny("When?", [throws("modelH", "H"), throws("modelI", "I")])).rejects.toThrow(new Error("I"));
  });
});
