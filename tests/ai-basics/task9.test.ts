import { describe, expect, it } from "vitest";
import { splitText } from "../../src/ai-basics/task9/task9";

describe("BASIC-009", () => {
  it.each([
    ["a b c d", 2, 0, ["a b", "c d"]],
    ["a b c d e", 3, 1, ["a b c", "c d e"]],
    ["a b c d e f", 3, 1, ["a b c", "c d e", "e f"]],
    ["a b", 5, 1, ["a b"]],
  ])("%j, size %d, overlap %d → %j", (text, size, overlap, expected) => {
    expect(splitText(text, size, overlap)).toEqual(expected);
  });
});
