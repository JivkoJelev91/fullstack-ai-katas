import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task2/task2";
import { connect } from "../support/mcp";

async function shop(left: number) {
  const stock = new Map([["pen", left]]);
  const client = await connect(createServer(stock));
  const order = async (product: string, count: number) => {
    const result = await client.callTool({ name: "order", arguments: { product, count } });
    return { text: (result.content[0] as { text: string }).text, isError: result.isError ?? false };
  };
  return { stock, order };
}

describe("MCP-002", () => {
  it("orders and makes the stock smaller", async () => {
    const { stock, order } = await shop(3);
    expect(await order("pen", 2)).toEqual({ text: "Ordered 2", isError: false });
    expect(stock.get("pen")).toBe(1);
  });

  it("can order the last ones", async () => {
    const { stock, order } = await shop(3);
    expect(await order("pen", 3)).toEqual({ text: "Ordered 3", isError: false });
    expect(stock.get("pen")).toBe(0);
  });

  it("refuses when there are not enough", async () => {
    const { stock, order } = await shop(1);
    expect(await order("pen", 2)).toEqual({ text: "Only 1 left", isError: true });
    expect(stock.get("pen"), "a refused order must not change the stock").toBe(1);
  });

  it("refuses an unknown product", async () => {
    const { order } = await shop(1);
    expect(await order("car", 1)).toEqual({ text: "Unknown product: car", isError: true });
  });
});
