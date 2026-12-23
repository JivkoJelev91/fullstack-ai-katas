import { describe, expect, it } from "vitest";
import { askAgent, callTools } from "../../src/real-work/examples";

// Tests 1-5 are the examples in task2.md, with the same data. Every test checks only what the code returns.
// npm run test:work:2 1 runs only test 1; npm run try:work:2 1 runs the same call without the tests.

describe("WORK-002", () => {
  it("1. Example 1: Ana cancels her pending order", async () => {
    expect(await callTools([["ana", "cancelOrder", "A-1003"], ["ana", "getOrder", "A-1003"]])).toEqual([
  { content: "Order A-1003 is canceled." },
  { content: '{"id":"A-1003","status":"canceled","total":35}' },
]);
  });

  it("2. Example 2: a delivered and a shipped order", async () => {
    expect(await callTools([["ana", "cancelOrder", "A-1001"], ["boris", "cancelOrder", "A-1002"], ["ana", "getOrder", "A-1001"]])).toEqual([
  { content: "Only pending orders can be canceled. This order is delivered.", isError: true },
  { content: "Only pending orders can be canceled. This order is shipped.", isError: true },
  { content: '{"id":"A-1001","status":"delivered","total":59}' },
]);
  });

  it("3. Example 3: another customer's order and one that doesn't exist", async () => {
    expect(await callTools([["ana", "cancelOrder", "A-1004"], ["ana", "cancelOrder", "A-9999"], ["boris", "getOrder", "A-1004"]])).toEqual([
  { content: "Order not found", isError: true },
  { content: "Order not found", isError: true },
  { content: '{"id":"A-1004","status":"pending","total":18}' },
]);
  });

  it("4. Example 4: in the agent, the person says yes", async () => {
    expect(await askAgent("Please cancel my order A-1003", ["cancelOrder", "getOrder"], "A-1003", "yes")).toEqual("The tools said: Order A-1003 is canceled. | {\"id\":\"A-1003\",\"status\":\"canceled\",\"total\":35}");
  });

  it("5. Example 5: in the agent, the person says no", async () => {
    expect(await askAgent("Please cancel my order A-1003", ["cancelOrder", "getOrder"], "A-1003", "no")).toEqual("The tools said: The person did not approve this. | {\"id\":\"A-1003\",\"status\":\"pending\",\"total\":35}");
  });
});
