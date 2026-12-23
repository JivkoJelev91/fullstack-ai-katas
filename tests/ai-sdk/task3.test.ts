import { describe, expect, it } from "vitest";
import { askAboutOrder } from "../../src/ai-sdk/task3/task3";
import { fromToolResult, sdkModel, text, toolCall } from "../support/mock-ai-sdk";

// Tests 1-4 are the examples in task3.md, with the same data. Every test checks only what askAboutOrder returns.
const orders: Record<string, { status: string }> = { A1: { status: "shipped" }, B2: { status: "lost" } };
const findOrder = async (orderId: string) => orders[orderId] ?? { status: `no order ${orderId}` };
/** Step 1: asks for getOrder; step 2: writes what the tool returned. */
const asksFor = (orderId: string) => sdkModel(toolCall("getOrder", { orderId }), fromToolResult((order) => `It is ${order?.status}.`));

describe("SDK-003", () => {
  it("1. Example 1: \"Where is order A1?\" → \"It is shipped.\"", async () => {
    expect(await askAboutOrder("Where is order A1?", asksFor("A1"), findOrder)).toBe("It is shipped.");
  });

  it("2. Example 2: \"Where is order B2?\" → \"It is lost.\"", async () => {
    expect(await askAboutOrder("Where is order B2?", asksFor("B2"), findOrder)).toBe("It is lost.");
  });

  it("3. Example 3: \"Hi\" → \"Hello!\"", async () => {
    expect(await askAboutOrder("Hi", sdkModel(text("Hello!")), findOrder)).toBe("Hello!");
  });

  it("4. Example 4: the model never stops asking → \"step 5\"", async () => {
    const loop = sdkModel((_options, step) => toolCall("getOrder", { orderId: "A1" }, `step ${step}`));
    expect(await askAboutOrder("Loop", loop, findOrder)).toBe("step 5");
  });
});
