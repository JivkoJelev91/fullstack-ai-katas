import { describe, expect, it, vi } from "vitest";
import { askAboutOrder } from "../../src/ai-sdk/task3/task3";
import { sdkModel, text, toolCall } from "../support/mock-ai-sdk";

const wantsOrder = toolCall("getOrder", { orderId: "A1" });

describe("SDK-003", () => {
  it("runs the tool and returns the final text", async () => {
    const findOrder = vi.fn(async () => ({ status: "shipped" }));
    const model = sdkModel(wantsOrder, text("It is shipped."));
    expect(await askAboutOrder("Where is order A1?", model, findOrder)).toBe("It is shipped.");
    expect(findOrder).toHaveBeenCalledWith("A1");
  });

  it("sends the tool's result back to the model", async () => {
    const model = sdkModel(wantsOrder, text("It is shipped."));
    await askAboutOrder("Where is order A1?", model, async () => ({ status: "shipped" }));
    expect(JSON.stringify(model.doGenerateCalls[1]!.prompt)).toContain('"status":"shipped"');
  });

  it("stops after 5 steps", async () => {
    const model = sdkModel(wantsOrder);
    await askAboutOrder("Where is order A1?", model, async () => ({ status: "shipped" }));
    expect(model.doGenerateCalls).toHaveLength(5);
  });

  it("doesn't call findOrder when the model answers at once", async () => {
    const findOrder = vi.fn(async () => ({ status: "shipped" }));
    expect(await askAboutOrder("Hi", sdkModel(text("Hello!")), findOrder)).toBe("Hello!");
    expect(findOrder).not.toHaveBeenCalled();
  });

  it.each(["B2", "C3"])("looks for order %s", async (orderId) => {
    const findOrder = vi.fn(async () => ({ status: "lost" }));
    await askAboutOrder("Where is it?", sdkModel(toolCall("getOrder", { orderId }), text("Lost.")), findOrder);
    expect(findOrder).toHaveBeenCalledExactlyOnceWith(orderId);
  });

  it("can look for two orders", async () => {
    const findOrder = vi.fn(async () => ({ status: "shipped" }));
    const model = sdkModel(wantsOrder, toolCall("getOrder", { orderId: "B2" }), text("Both are shipped."));
    expect(await askAboutOrder("A1 and B2?", model, findOrder)).toBe("Both are shipped.");
    expect(findOrder.mock.calls).toEqual([["A1"], ["B2"]]);
  });
});
