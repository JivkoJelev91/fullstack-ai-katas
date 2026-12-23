import { describe, expect, it } from "vitest";
import { wrongQuotes } from "../../src/rag/task5/task5";

// Tests 1-5 are the examples in task5.md, with the same data. Every test checks only what wrongQuotes returns.
// npm run test:rag:5 1 runs only test 1; npm run try:rag:5 1 runs the same call without the tests.

describe("RAG-005", () => {
  it("1. Example 1: 5 days in source 1", () => {
    expect(wrongQuotes([{ source: 1, text: "5 days" }], ["Refunds take 5 days.", "Delivery is free."])).toEqual([]);
  });

  it("2. Example 2: 9 days in source 1, free in source 2", () => {
    expect(wrongQuotes([{ source: 1, text: "9 days" }, { source: 2, text: "free" }], ["Refunds take 5 days.", "Delivery is free."])).toEqual(["9 days"]);
  });

  it("3. Example 3: free in source 1", () => {
    expect(wrongQuotes([{ source: 1, text: "free" }], ["Refunds take 5 days.", "Delivery is free."])).toEqual(["free"]);
  });

  it("4. Example 4: refunds in source 1", () => {
    expect(wrongQuotes([{ source: 1, text: "refunds" }], ["Refunds take 5 days.", "Delivery is free."])).toEqual(["refunds"]);
  });

  it("5. Example 5: 7 days and 10 euro", () => {
    expect(wrongQuotes([{ source: 1, text: "7 days" }, { source: 2, text: "10 euro" }], ["Refunds take 5 days.", "Delivery is free."])).toEqual(["7 days", "10 euro"]);
  });
});
