import { describe, expect, it } from "vitest";
import { answer, createModels } from "../../src/ai-sdk/task7/task7";
import { sdkModel, text } from "../support/mock-ai-sdk";

function setup() {
  const fast = sdkModel(text("In 2 days."));
  const smart = sdkModel(text("Here is a full answer."));
  return { fast, smart, provider: createModels(fast, smart) };
}

describe("SDK-007", () => {
  it("gives each model by its name", () => {
    const { fast, smart, provider } = setup();
    expect(provider.languageModel("fast")).toBe(fast);
    expect(provider.languageModel("smart")).toBe(smart);
  });

  it("throws for a name it doesn't have", () => {
    const { provider } = setup();
    expect(() => provider.languageModel("big" as never)).toThrow();
  });

  it("uses the fast model for a short question", async () => {
    const { fast, smart, provider } = setup();
    expect(await answer(provider, "Where is my order?")).toEqual({ model: "fast", text: "In 2 days." });
    expect(fast.doGenerateCalls).toHaveLength(1);
    expect(smart.doGenerateCalls).toHaveLength(0);
  });

  it.each([
    [99, "fast", "In 2 days."],
    [100, "fast", "In 2 days."],
    [101, "smart", "Here is a full answer."],
    [400, "smart", "Here is a full answer."],
  ])("a question of %d characters → %s", async (length, model, reply) => {
    const { fast, smart, provider } = setup();
    expect(await answer(provider, "x".repeat(length))).toEqual({ model, text: reply });
    expect([fast.doGenerateCalls.length, smart.doGenerateCalls.length]).toEqual(model === "fast" ? [1, 0] : [0, 1]);
  });

  it("sends the question as the prompt", async () => {
    const { fast, provider } = setup();
    await answer(provider, "Do you ship to Varna?");
    expect(JSON.stringify(fast.doGenerateCalls[0]!.prompt)).toContain("Do you ship to Varna?");
  });
});
