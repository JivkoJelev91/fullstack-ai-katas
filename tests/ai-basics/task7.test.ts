import { describe, expect, it } from "vitest";
import { cosineSimilarity } from "../../src/ai-basics/task7/task7";

// Tests 1-5 are the examples in task7.md, with the same data. Every test checks only what cosineSimilarity returns.
// npm run test:basics:7 1 runs only test 1; npm run try:basics:7 1 runs the same call without the tests.

describe("BASIC-007", () => {
  it("1. Example 1: [3, 4] and [4, 3] → 0.96", () => {
    expect(cosineSimilarity([3, 4], [4, 3])).toBeCloseTo(0.96, 6);
  });

  it("2. Example 2: [1, 0] and [5, 0] → 1", () => {
    expect(cosineSimilarity([1, 0], [5, 0])).toBeCloseTo(1, 6);
  });

  it("3. Example 3: [1, 0] and [-1, 0] → -1", () => {
    expect(cosineSimilarity([1, 0], [-1, 0])).toBeCloseTo(-1, 6);
  });

  it("4. Example 4: [0, 0] and [1, 2] → 0", () => {
    expect(cosineSimilarity([0, 0], [1, 2])).toBe(0);
  });

  it("5. Example 5: [0, 3, 4] and [0, 0, 5] → 0.8", () => {
    expect(cosineSimilarity([0, 3, 4], [0, 0, 5])).toBeCloseTo(0.8, 6);
  });
});
