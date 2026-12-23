import { describe, expect, it } from "vitest";
import { percentile } from "../../src/ai-production/task2/task2";

// Tests 1-5 are the examples in task2.md, with the same data. Every test checks only what percentile returns.
// npm run test:aiops:2 1 runs only test 1; npm run try:aiops:2 1 runs the same call without the tests.

describe("AIOPS-002", () => {
  it("1. Example 1: [30, 10, 20, 40], 50", () => {
    expect(percentile([30, 10, 20, 40], 50)).toEqual(20);
  });

  it("2. Example 2: [100, 9, 10], 95", () => {
    expect(percentile([100, 9, 10], 95)).toEqual(100);
  });

  it("3. Example 3: [4, 3, 2, 1], 25", () => {
    expect(percentile([4, 3, 2, 1], 25)).toEqual(1);
  });

  it("4. Example 4: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 90", () => {
    expect(percentile([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 90)).toEqual(90);
  });

  it("5. Example 5: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 92", () => {
    expect(percentile([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 92)).toEqual(100);
  });
});
