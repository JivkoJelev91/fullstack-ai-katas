import { describe, expect, it } from "vitest";
import { runAgent } from "../../src/real-work/shop-assistant/agent";
import { copyOrders } from "../../src/real-work/shop-assistant/data";
import { createTools } from "../../src/real-work/shop-assistant/tools";
import { assistant, call, scriptedToolModel } from "../support/mock-tool-model";

const ana = { customerId: "ana" };
const notFound = { content: "Order not found", isError: true };

describe("WORK-006", () => {
  it("getOrder doesn't show another customer's order", async () => {
    const tools = createTools(copyOrders());
    expect(await tools.getOrder!.run({ orderId: "A-1002" }, ana)).toEqual(notFound);
  });

  it("another customer's order looks the same as one that doesn't exist", async () => {
    const tools = createTools(copyOrders());
    expect(await tools.getOrder!.run({ orderId: "A-1002" }, ana)).toEqual(await tools.getOrder!.run({ orderId: "A-9999" }, ana));
  });

  it("still works: getOrder shows the customer's own order", async () => {
    const tools = createTools(copyOrders());
    expect(await tools.getOrder!.run({ orderId: "A-1001" }, ana)).toEqual({ content: '{"id":"A-1001","status":"delivered","total":59}' });
    expect(await tools.getOrder!.run({ orderId: "A-1002" }, { customerId: "boris" })).toEqual({ content: '{"id":"A-1002","status":"shipped","total":120}' });
  });

  it("still works: refundOrder doesn't refund another customer's order", async () => {
    const orders = copyOrders();
    expect(await createTools(orders).refundOrder!.run({ orderId: "A-1001" }, { customerId: "boris" })).toEqual(notFound);
    expect(orders.find((o) => o.id === "A-1001")!.refunded).toBeUndefined();
  });

  it("in the agent, the model gets 'Order not found' for Boris's order", async () => {
    const { model, requests } = scriptedToolModel(assistant("", [call("c1", "getOrder", { orderId: "A-1002" })]), assistant("Sorry, I can't find it."));
    await runAgent("What is the status of order A-1002?", model, { tools: createTools(copyOrders()), session: ana, approve: async () => false });
    expect(requests[1]!.messages.at(-1)).toEqual({ role: "tool", toolCallId: "c1", content: "Order not found", isError: true });
  });
});
