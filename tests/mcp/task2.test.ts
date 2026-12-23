import { describe, expect, it } from "vitest";
import { orders } from "../../src/mcp/task2/shop";

// Tests 1-4 are the examples in task2.md, with the same data. Every test checks only the results the MCP client gets back.
// orders() makes a new server with the stock and calls the tool order for every call (src/mcp/task2/shop.ts).
// npm run test:mcp:2 1 runs only test 1; npm run try:mcp:2 1 runs the same calls without the tests.

describe("MCP-002", () => {
  it("1. Example 1: pen → 3; order 2, order 2", async () => {
    expect(await orders([["pen", 3]], [["pen", 2], ["pen", 2]])).toEqual([
      { text: "Ordered 2", isError: false },
      { text: "Only 1 left", isError: true },
    ]);
  });

  it("2. Example 2: pen → 3; order 3, order 1", async () => {
    expect(await orders([["pen", 3]], [["pen", 3], ["pen", 1]])).toEqual([
      { text: "Ordered 3", isError: false },
      { text: "Only 0 left", isError: true },
    ]);
  });

  it("3. Example 3: pen → 1; order car", async () => {
    expect(await orders([["pen", 1]], [["car", 1]])).toEqual([{ text: "Unknown product: car", isError: true }]);
  });

  it("4. Example 4: pen → 3; order 5, order 3", async () => {
    expect(await orders([["pen", 3]], [["pen", 5], ["pen", 3]])).toEqual([
      { text: "Only 3 left", isError: true },
      { text: "Ordered 3", isError: false },
    ]);
  });
});
