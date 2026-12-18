import { describe, expect, it, vi } from "vitest";
import { askWithReport } from "../../src/ai-sdk/task6/task6";
import { sdkModel, text, toolCall } from "../support/mock-ai-sdk";

const shipped = async () => ({ status: "shipped" });

describe("SDK-006", () => {
  it("reports the steps, the tools and the tokens", async () => {
    const model = sdkModel(toolCall("getOrder", { orderId: "A1" }), text("It is shipped."));
    expect(await askWithReport("Where is order A1?", model, shipped)).toEqual({
      text: "It is shipped.",
      steps: 2,
      toolsUsed: ["getOrder"],
      totalTokens: 30,
    });
  });

  it("has one step and no tools when the model answers at once", async () => {
    expect(await askWithReport("Hi", sdkModel(text("Hello!")), shipped)).toEqual({ text: "Hello!", steps: 1, toolsUsed: [], totalTokens: 15 });
  });

  it("lists the same tool every time it ran", async () => {
    const findOrder = vi.fn(shipped);
    const model = sdkModel(toolCall("getOrder", { orderId: "A1" }), toolCall("getOrder", { orderId: "B2" }), text("Both are shipped."));
    expect(await askWithReport("A1 and B2?", model, findOrder)).toEqual({
      text: "Both are shipped.",
      steps: 3,
      toolsUsed: ["getOrder", "getOrder"],
      totalTokens: 45,
    });
    expect(findOrder.mock.calls).toEqual([["A1"], ["B2"]]);
  });

  it("stops after 5 steps", async () => {
    const model = sdkModel(toolCall("getOrder", { orderId: "A1" }));
    const report = await askWithReport("Loop", model, shipped);
    expect(report.steps).toBe(5);
    expect(report.toolsUsed).toEqual(Array(5).fill("getOrder"));
    expect(report.totalTokens).toBe(75);
  });

  it("sends the question as the prompt", async () => {
    const model = sdkModel(text("ok"));
    await askWithReport("Where is order C3?", model, shipped);
    expect(JSON.stringify(model.doGenerateCalls[0]!.prompt)).toContain("Where is order C3?");
  });
});
