import { describe, expect, it } from "vitest";
import { buildGraph } from "../../src/langchain/task3/task3";

// Tests 1-5 are the examples in task3.md, with the same data. Every test checks only what the graph returns.
// npm run test:langchain:3 1 runs only test 1; npm run try:langchain:3 1 runs the same call without the tests.

describe("LC-003", () => {
  it("1. Example 1: 30 → 120", async () => {
    expect(await buildGraph().invoke({ number: 30 })).toEqual({ number: 120 });
  }, 20_000);

  it("2. Example 2: 25 → 100", async () => {
    expect(await buildGraph().invoke({ number: 25 })).toEqual({ number: 100 });
  }, 20_000);

  it("3. Example 3: 80 → 160", async () => {
    expect(await buildGraph().invoke({ number: 80 })).toEqual({ number: 160 });
  }, 20_000);

  it("4. Example 4: 100 → 200", async () => {
    expect(await buildGraph().invoke({ number: 100 })).toEqual({ number: 200 });
  }, 20_000);

  it("5. Example 5: 1 → 128", async () => {
    expect(await buildGraph().invoke({ number: 1 })).toEqual({ number: 128 });
  }, 20_000);
});
