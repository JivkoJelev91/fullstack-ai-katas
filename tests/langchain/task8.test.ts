import { describe, expect, it } from "vitest";
import { graph } from "../../src/langchain/task8/task8";

// Tests 1-3 are the examples in task8.md, with the same data. Every test checks only what the graph returns.
// npm run test:langchain:8 1 runs only test 1; npm run try:langchain:8 1 runs the same call without the tests.

describe("LC-008", () => {
  it("1. Example 1: no log at the start", async () => {
    expect(await graph.invoke({ question: "Hi" })).toEqual({ question: "Hi", log: ["checked: Hi", "answered: Hi"] });
  }, 20_000);

  it("2. Example 2: one line in the log at the start", async () => {
    expect(await graph.invoke({ question: "Where is my order?", log: ["started"] })).toEqual({ question: "Where is my order?", log: ["started", "checked: Where is my order?", "answered: Where is my order?"] });
  }, 20_000);

  it("3. Example 3: two lines in the log at the start", async () => {
    expect(await graph.invoke({ question: "Bye", log: ["started", "user: Ann"] })).toEqual({ question: "Bye", log: ["started", "user: Ann", "checked: Bye", "answered: Bye"] });
  }, 20_000);
});
