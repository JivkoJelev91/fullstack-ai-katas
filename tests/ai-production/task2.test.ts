import { describe, expect, it } from "vitest";
import { percentile } from "../../src/ai-production/task2/task2";

describe("AIOPS-002", () => {
  it.each([
    [[30, 10, 20, 40], 50, 20],
    [[100, 9, 10], 95, 100],
  ])("%j, percent %d → %d", (times, percent, expected) => {
    expect(percentile(times, percent)).toBe(expected);
  });

  it.each([
    [[5], 95, 5],
    [[1, 2, 3, 4], 100, 4],
    [[4, 3, 2, 1], 25, 1],
    [[10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 90, 90],
    [[10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 95, 100],
  ])("%j, percent %d → %d", (times, percent, expected) => {
    expect(percentile(times, percent)).toBe(expected);
  });
});
