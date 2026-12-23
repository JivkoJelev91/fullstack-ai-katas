import { describe, expect, it } from "vitest";
import { askWithReport } from "../../src/ai-sdk/task6/task6";
import { sdkModel, text, toolCall } from "../support/mock-ai-sdk";

// Tests 1-4 are the examples in task6.md, with the same data. Every test checks only what askWithReport returns.
// Every answer of the fake model uses 15 tokens.
const shipped = async () => ({ status: "shipped" });

describe("SDK-006", () => {
  it("1. Example 1: one tool, then the answer", async () => {
    const model = sdkModel(toolCall("getOrder", { orderId: "A1" }), text("It is shipped."));
    expect(await askWithReport("Where is order A1?", model, shipped)).toEqual({ text: "It is shipped.", steps: 2, toolsUsed: ["getOrder"], totalTokens: 30 });
  });

  it("2. Example 2: the answer at once", async () => {
    expect(await askWithReport("Hi", sdkModel(text("Hello!")), shipped)).toEqual({ text: "Hello!", steps: 1, toolsUsed: [], totalTokens: 15 });
  });

  it("3. Example 3: the same tool two times", async () => {
    const model = sdkModel(toolCall("getOrder", { orderId: "A1" }), toolCall("getOrder", { orderId: "B2" }), text("Both are shipped."));
    expect(await askWithReport("A1 and B2?", model, shipped)).toEqual({
      text: "Both are shipped.",
      steps: 3,
      toolsUsed: ["getOrder", "getOrder"],
      totalTokens: 45,
    });
  });

  it("4. Example 4: the model never stops asking → 5 steps", async () => {
    const model = sdkModel((_options, step) => toolCall("getOrder", { orderId: "A1" }, `step ${step}`));
    expect(await askWithReport("Loop", model, shipped)).toEqual({
      text: "step 5",
      steps: 5,
      toolsUsed: ["getOrder", "getOrder", "getOrder", "getOrder", "getOrder"],
      totalTokens: 75,
    });
  });
});
