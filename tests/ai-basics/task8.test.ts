import { describe, expect, it } from "vitest";
import { findBest } from "../../src/ai-basics/task8/task8";

// Tests 1-5 are the examples in task8.md, with the same data. Every test checks only what findBest returns.
// npm run test:basics:8 1 runs only test 1; npm run try:basics:8 1 runs the same call without the tests.

const documents = () => [
  { id: "cats", vector: [0, 1] },
  { id: "refunds", vector: [1, 0] },
  { id: "prices", vector: [4, 3] },
];

describe("BASIC-008", () => {
  it("1. Example 1: question [1, 0], count = 2", () => {
    expect(findBest([1, 0], documents(), 2)).toEqual(["refunds", "prices"]);
  });

  it("2. Example 2: question [0, 1], count = 1", () => {
    expect(findBest([0, 1], documents(), 1)).toEqual(["cats"]);
  });

  it("3. Example 3: question [1, 0], count = 10", () => {
    expect(findBest([1, 0], documents(), 10)).toEqual(["refunds", "prices", "cats"]);
  });

  it("4. Example 4: question [4, 3], count = 3", () => {
    expect(findBest([4, 3], documents(), 3)).toEqual(["prices", "refunds", "cats"]);
  });

  it("5. Example 5: question [1, 0], count = 0 → []", () => {
    expect(findBest([1, 0], documents(), 0)).toEqual([]);
  });
});
