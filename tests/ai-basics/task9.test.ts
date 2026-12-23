import { describe, expect, it } from "vitest";
import { splitText } from "../../src/ai-basics/task9/task9";

// Tests 1-5 are the examples in task9.md, with the same data. Every test checks only what splitText returns.
// npm run test:basics:9 1 runs only test 1; npm run try:basics:9 1 runs the same call without the tests.

describe("BASIC-009", () => {
  it("1. Example 1: a b c d e f, size = 3, overlap = 1", () => {
    expect(splitText("a b c d e f", 3, 1)).toEqual(["a b c", "c d e", "e f"]);
  });

  it("2. Example 2: a b c d, size = 2, overlap = 0", () => {
    expect(splitText("a b c d", 2, 0)).toEqual(["a b", "c d"]);
  });

  it("3. Example 3: a b c d e, size = 3, overlap = 1", () => {
    expect(splitText("a b c d e", 3, 1)).toEqual(["a b c", "c d e"]);
  });

  it("4. Example 4: a b, size = 5, overlap = 1", () => {
    expect(splitText("a b", 5, 1)).toEqual(["a b"]);
  });

  it("5. Example 5: a b c d e f g, size = 4, overlap = 2", () => {
    expect(splitText("a b c d e f g", 4, 2)).toEqual(["a b c d", "c d e f", "e f g"]);
  });
});
