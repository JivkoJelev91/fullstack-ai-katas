import { describe, expect, it } from "vitest";
import { cosineSimilarity } from "../../src/ai-basics/task7/task7";

describe("BASIC-007", () => {
  it.each([
    [[1, 0], [1, 0], 1],
    [[1, 0], [5, 0], 1],
    [[1, 0], [0, 1], 0],
    [[3, 4], [4, 3], 0.96],
    [[0, 0], [1, 2], 0],
  ])("%j and %j → %d", (a, b, expected) => {
    expect(cosineSimilarity(a, b)).toBeCloseTo(expected, 6);
  });

  it.each([
    [[1, 0], [-1, 0], -1],
    [[1, 2, 3], [2, 4, 6], 1],
    [[1, 0, 0], [0, 0, 1], 0],
    [[1, 0], [1, 1], 0.707107],
    [[0, 0], [0, 0], 0],
  ])("%j and %j → %d", (a, b, expected) => {
    expect(cosineSimilarity(a, b)).toBeCloseTo(expected, 5);
  });
});
