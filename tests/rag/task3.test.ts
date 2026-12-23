import { describe, expect, it } from "vitest";
import { joinResults } from "../../src/rag/task3/task3";

// Tests 1-5 are the examples in task3.md, with the same data. Every test checks only what joinResults returns.
// npm run test:rag:3 1 runs only test 1; npm run try:rag:3 1 runs the same call without the tests.

describe("RAG-003", () => {
  it("1. Example 1: [\"a\", \"b\", \"c\"], [\"c\", \"a\"]", () => {
    expect(joinResults(["a", "b", "c"], ["c", "a"])).toEqual(["a", "c", "b"]);
  });

  it("2. Example 2: [\"a\", \"b\", \"c\"], [\"b\"]", () => {
    expect(joinResults(["a", "b", "c"], ["b"])).toEqual(["b", "a", "c"]);
  });

  it("3. Example 3: [\"a\", \"b\"], [\"a\", \"b\"]", () => {
    expect(joinResults(["a", "b"], ["a", "b"])).toEqual(["a", "b"]);
  });

  it("4. Example 4: [\"a\"], []", () => {
    expect(joinResults(["a"], [])).toEqual(["a"]);
  });

  it("5. Example 5: [], [\"x\", \"y\"]", () => {
    expect(joinResults([], ["x", "y"])).toEqual(["x", "y"]);
  });
});
