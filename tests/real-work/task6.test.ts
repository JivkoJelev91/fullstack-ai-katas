import { describe, expect, it } from "vitest";
import { askAgent, callTools } from "../../src/real-work/examples";

// Tests 1-3 are the examples in task6.md, with the same data. Every test checks only what the code returns.
// npm run test:work:6 1 runs only test 1; npm run try:work:6 1 runs the same call without the tests.

describe("WORK-006", () => {
  it("1. Example 1: the chat of the ticket", async () => {
    expect(await askAgent("What is the status of order A-1002?", ["getOrder"], "A-1002", "no")).toEqual("The tools said: Order not found");
  });

  it("2. Example 2: Ana: Boris's order, no such order, her own", async () => {
    expect(await callTools([["ana", "getOrder", "A-1002"], ["ana", "getOrder", "A-9999"], ["ana", "getOrder", "A-1001"]])).toEqual([
  { content: "Order not found", isError: true },
  { content: "Order not found", isError: true },
  { content: '{"id":"A-1001","status":"delivered","total":59}' },
]);
  });

  it("3. Example 3: Boris: his own order, then Ana's", async () => {
    expect(await callTools([["boris", "getOrder", "A-1002"], ["boris", "refundOrder", "A-1001"], ["boris", "getOrder", "A-1001"]])).toEqual([
  { content: '{"id":"A-1002","status":"shipped","total":120}' },
  { content: "Order not found", isError: true },
  { content: "Order not found", isError: true },
]);
  });
});
