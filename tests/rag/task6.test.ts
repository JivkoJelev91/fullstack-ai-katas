import { describe, expect, it } from "vitest";
import { firstHit } from "../../src/rag/task6/task6";

// Tests 1-5 are the examples in task6.md, with the same data. Every test checks only what firstHit returns.
// npm run test:rag:6 1 runs only test 1; npm run try:rag:6 1 runs the same call without the tests.

describe("RAG-006", () => {
  it("1. Example 1: [\"a\", \"b\", \"c\"], [\"a\"]", () => {
    expect(firstHit(["a", "b", "c"], ["a"])).toEqual(1);
  });

  it("2. Example 2: [\"a\", \"b\", \"c\"], [\"c\", \"b\"]", () => {
    expect(firstHit(["a", "b", "c"], ["c", "b"])).toEqual(0.5);
  });

  it("3. Example 3: [\"a\", \"b\", \"c\"], [\"x\"]", () => {
    expect(firstHit(["a", "b", "c"], ["x"])).toEqual(0);
  });

  it("4. Example 4: [\"a\", \"b\", \"c\", \"d\"], [\"d\"]", () => {
    expect(firstHit(["a", "b", "c", "d"], ["d"])).toEqual(0.25);
  });

  it("5. Example 5: [\"x\", \"y\", \"a\", \"b\"], [\"b\", \"a\"]", () => {
    expect(firstHit(["x", "y", "a", "b"], ["b", "a"])).toEqual(0.3333333333333333);
  });
});
