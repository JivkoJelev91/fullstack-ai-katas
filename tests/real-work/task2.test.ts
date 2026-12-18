import { describe, expect, it } from "vitest";
import { runAgent } from "../../src/real-work/shop-assistant/agent";
import { copyOrders } from "../../src/real-work/shop-assistant/data";
import { createTools } from "../../src/real-work/shop-assistant/tools";
import { assistant, call, scriptedToolModel } from "../support/mock-tool-model";

const ana = { customerId: "ana" };
const setup = () => {
  const orders = copyOrders();
  return { orders, tools: createTools(orders), status: (id: string) => orders.find((o) => o.id === id)!.status };
};

describe("WORK-002", () => {
  it("has a dangerous tool cancelOrder with an orderId", () => {
    const { tools } = setup();
    expect(tools.cancelOrder?.spec.name).toBe("cancelOrder");
    expect(tools.cancelOrder?.dangerous).toBe(true);
    expect(tools.cancelOrder?.spec.parameters).toEqual(tools.getOrder!.spec.parameters);
  });

  it("cancels Ana's pending order A-1003", async () => {
    const { tools, status } = setup();
    expect(await tools.cancelOrder!.run({ orderId: "A-1003" }, ana)).toEqual({ content: "Order A-1003 is canceled." });
    expect(status("A-1003")).toBe("canceled");
  });

  it("doesn't cancel an order that is not pending", async () => {
    const { tools, status } = setup();
    expect(await tools.cancelOrder!.run({ orderId: "A-1001" }, ana)).toEqual({ content: "Only pending orders can be canceled. This order is delivered.", isError: true });
    expect(await tools.cancelOrder!.run({ orderId: "A-1002" }, { customerId: "boris" })).toEqual({
      content: "Only pending orders can be canceled. This order is shipped.",
      isError: true,
    });
    expect(status("A-1001")).toBe("delivered");
    expect(status("A-1002")).toBe("shipped");
  });

  it("doesn't find another customer's order or one that doesn't exist", async () => {
    const { tools, status } = setup();
    expect(await tools.cancelOrder!.run({ orderId: "A-1004" }, ana)).toEqual({ content: "Order not found", isError: true });
    expect(await tools.cancelOrder!.run({ orderId: "A-9999" }, ana)).toEqual({ content: "Order not found", isError: true });
    expect(status("A-1004")).toBe("pending");
  });

  it.each([
    [true, "canceled"],
    [false, "pending"],
  ])("in the agent, approve → %s leaves the order %s", async (yes, expected) => {
    const { tools, status } = setup();
    const { model } = scriptedToolModel(assistant("", [call("c1", "cancelOrder", { orderId: "A-1003" })]), assistant("ok"));
    const asked: string[] = [];
    await runAgent("Cancel A-1003", model, { tools, session: ana, approve: async (c) => (asked.push(c.name), yes) });
    expect(asked).toEqual(["cancelOrder"]);
    expect(status("A-1003")).toBe(expected);
  });

  it("still works: refundOrder refunds Ana's delivered order", async () => {
    const { tools } = setup();
    expect(await tools.refundOrder!.run({ orderId: "A-1001" }, ana)).toEqual({ content: "Order A-1001 is refunded: 59 euros." });
  });
});
