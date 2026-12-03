import { describe, expect, it } from "vitest";
import { recallAt } from "../../src/ai-basics/task18/task18";

describe("BASIC-018", () => {
  it.each([
    [["a", "b", "c", "d"], ["a", "d"], 4, 1],
    [["a", "b", "c", "d"], ["a", "d"], 2, 0.5],
    [["a", "b"], ["x"], 2, 0],
    [["a", "b", "c"], ["c"], 2, 0],
  ])("found %j, relevant %j, count %d → %d", (found, relevant, count, expected) => {
    expect(recallAt(found, relevant, count)).toBe(expected);
  });
});
