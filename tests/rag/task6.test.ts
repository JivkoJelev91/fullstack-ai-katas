import { describe, expect, it } from "vitest";
import { firstHit } from "../../src/rag/task6/task6";

describe("RAG-006", () => {
  it.each([
    [["a"], 1],
    [["c", "b"], 0.5],
    [["x"], 0],
  ])("relevant %j → %d", (relevant, expected) => {
    expect(firstHit(["a", "b", "c"], relevant)).toBe(expected);
  });

  it.each([
    [["a", "b", "c", "d"], ["d"], 0.25],
    [["a", "b"], ["a", "b"], 1],
    [["x", "y", "a", "b"], ["b", "a"], 1 / 3],
    [[], ["a"], 0],
  ] as Array<[string[], string[], number]>)("found %j, relevant %j → %d", (found, relevant, expected) => {
    expect(firstHit(found, relevant)).toBeCloseTo(expected, 10);
  });
});
