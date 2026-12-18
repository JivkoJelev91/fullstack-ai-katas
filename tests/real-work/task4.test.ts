import { describe, expect, it } from "vitest";
import { classify, parseCategory } from "../../src/real-work/shop-assistant/classifier";
import { CLASSIFIER_CASES, classifierScore } from "../../src/real-work/shop-assistant/evals/classifier-cases";
import { reply, scriptedLLM } from "../support/mock-llm";

describe("WORK-004", () => {
  it.each([
    ["Shipping", "shipping"],
    [" returns ", "returns"],
    ["returns\n", "returns"],
    ["Billing.", "billing"],
    ["Category: billing", "billing"],
    ["SHIPPING", "shipping"],
    ["Returns.", "returns"],
  ])("%j → %s", (text, expected) => {
    expect(parseCategory(text)).toBe(expected);
  });

  it.each([["I am not sure"], [""]])("still works: %j → other", (text) => {
    expect(parseCategory(text)).toBe("other");
  });

  it("the eval gives 19/20 and its data is not changed", () => {
    expect(CLASSIFIER_CASES).toHaveLength(20);
    const last = CLASSIFIER_CASES[19]!;
    expect([last.modelOutput, last.expected]).toEqual(["billing", "shipping"]);
    expect(classifierScore(parseCategory)).toBe(19);
  });

  it("classify parses the model's answer", async () => {
    const { llm } = scriptedLLM(reply("Category: Returns."));
    expect(await classify(llm, "How do I send back the shoes?")).toBe("returns");
  });
});
