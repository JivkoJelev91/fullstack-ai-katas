import { describe, expect, it } from "vitest";
import { buildGraph } from "../../src/langchain/task5/task5";

// Tests 1-3 are the examples in task5.md, with the same data. Every test checks only what the graph returns.
// npm run test:langchain:5 1 runs only test 1; npm run try:langchain:5 1 runs the same call without the tests.

describe("LC-005", () => {
  it("1. Example 1: \"  hello \" → \"HELLO!\"", async () => {
    expect(await buildGraph().invoke({ text: "  hello " })).toEqual({ text: "HELLO!" });
  }, 20_000);

  it("2. Example 2: \"   Good day   \" → \"GOOD DAY!\"", async () => {
    expect(await buildGraph().invoke({ text: "   Good day   " })).toEqual({ text: "GOOD DAY!" });
  }, 20_000);

  it("3. Example 3: \"ok\" → \"OK!\"", async () => {
    expect(await buildGraph().invoke({ text: "ok" })).toEqual({ text: "OK!" });
  }, 20_000);
});
