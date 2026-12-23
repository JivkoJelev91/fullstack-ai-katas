import { describe, expect, it } from "vitest";
import { classify, parseCategory } from "../../src/real-work/shop-assistant/classifier";
import { classifierScore } from "../../src/real-work/shop-assistant/evals/classifier-cases";

// Tests 1-5 are the examples in task4.md, with the same data. Every test checks only what the code returns.
// npm run test:work:4 1 runs only test 1; npm run try:work:4 1 runs the same call without the tests.

/** A model that always gives this answer. */
const says = (text: string) => ({ complete: async () => ({ text, stopReason: "end" as const, usage: { inputTokens: 40, outputTokens: 3 } }) });

describe("WORK-004", () => {
  it("1. Example 1: Category: billing", () => {
    expect(parseCategory("Category: billing")).toEqual("billing");
  });

  it("2. Example 2: case, spaces, a dot", () => {
    expect([parseCategory("SHIPPING"), parseCategory(" returns \n"), parseCategory("Billing.")]).toEqual(["shipping", "returns", "billing"]);
  });

  it("3. Example 3: answers that are not a category", () => {
    expect([parseCategory("Returns."), parseCategory("I am not sure"), parseCategory(""), parseCategory("not billing")]).toEqual(["returns", "other", "other", "other"]);
  });

  it("4. Example 4: classify, all differences together", async () => {
    expect(await classify(says("Category: Returns.\n"), "How do I send back the shoes?")).toEqual("returns");
  });

  it("5. Example 5: the eval → 19 of 20", () => {
    expect(classifierScore(parseCategory)).toEqual(19);
  });
});
