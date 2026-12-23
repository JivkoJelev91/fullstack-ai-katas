import { describe, expect, it } from "vitest";
import { recallAt } from "../../src/ai-basics/task18/task18";

// Tests 1-6 are the examples in task18.md, with the same data. Every test checks only what recallAt returns.
// npm run test:basics:18 1 runs only test 1; npm run try:basics:18 1 runs the same call without the tests.

describe("BASIC-018", () => {
  it("1. Example 1: [\"a\", \"b\", \"c\", \"d\"], [\"a\", \"d\"], 4", () => {
    expect(recallAt(["a", "b", "c", "d"], ["a", "d"], 4)).toEqual(1);
  });

  it("2. Example 2: [\"a\", \"b\", \"c\", \"d\"], [\"a\", \"d\"], 2", () => {
    expect(recallAt(["a", "b", "c", "d"], ["a", "d"], 2)).toEqual(0.5);
  });

  it("3. Example 3: [\"a\", \"b\"], [\"x\"], 2", () => {
    expect(recallAt(["a", "b"], ["x"], 2)).toEqual(0);
  });

  it("4. Example 4: [\"a\", \"b\", \"c\"], [\"c\"], 2", () => {
    expect(recallAt(["a", "b", "c"], ["c"], 2)).toEqual(0);
  });

  it("5. Example 5: [\"a\", \"b\", \"c\", \"d\"], [\"a\", \"b\", \"c\", \"d\"], 1", () => {
    expect(recallAt(["a", "b", "c", "d"], ["a", "b", "c", "d"], 1)).toEqual(0.25);
  });

  it("6. Example 6: [\"a\"], [\"a\", \"b\"], 5", () => {
    expect(recallAt(["a"], ["a", "b"], 5)).toEqual(0.5);
  });
});
