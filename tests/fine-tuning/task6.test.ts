import { describe, expect, it } from "vitest";
import { splitExamples } from "../../src/fine-tuning/task6/task6";

// Tests 1-4 are the examples in task6.md, with the same data. Every test checks only what splitExamples returns.
// npm run test:ft:6 1 runs only test 1; npm run try:ft:6 1 runs the same call without the tests.

describe("FT-006", () => {
  it("1. Example 1: [\"a\", \"b\", \"c\", \"d\", \"e\", \"f\", \"g\", \"h\", \"i\", \"j\", \"k\"], every = 5", () => {
    expect(splitExamples(["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"], 5)).toEqual({ train: ["a", "b", "c", "d", "f", "g", "h", "i", "k"], test: ["e", "j"] });
  });

  it("2. Example 2: [\"a\", \"b\", \"c\", \"d\"], every = 4", () => {
    expect(splitExamples(["a", "b", "c", "d"], 4)).toEqual({ train: ["a", "b", "c"], test: ["d"] });
  });

  it("3. Example 3: [\"a\", \"b\", \"c\"], every = 10", () => {
    expect(splitExamples(["a", "b", "c"], 10)).toEqual({ train: ["a", "b", "c"], test: [] });
  });

  it("4. Example 4: [\"a\", \"b\", \"c\", \"d\", \"e\"], every = 2", () => {
    expect(splitExamples(["a", "b", "c", "d", "e"], 2)).toEqual({ train: ["a", "c", "e"], test: ["b", "d"] });
  });
});
