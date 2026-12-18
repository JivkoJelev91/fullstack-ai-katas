import { describe, expect, it } from "vitest";
import { splitExamples } from "../../src/fine-tuning/task6/task6";

describe("FT-006", () => {
  it("puts every 5th example in the test part", () => {
    expect(splitExamples(["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"], 5)).toEqual({
      train: ["a", "b", "c", "d", "f", "g", "h", "i", "k"],
      test: ["e", "j"],
    });
  });

  it.each([
    [2, [1, 2, 3, 4, 5], [1, 3, 5], [2, 4]],
    [3, [1, 2, 3, 4, 5, 6], [1, 2, 4, 5], [3, 6]],
    [1, [1, 2, 3], [], [1, 2, 3]],
    [10, [1, 2, 3], [1, 2, 3], []],
    [4, [1, 2, 3, 4], [1, 2, 3], [4]],
  ])("every %d", (every, examples, train, test) => {
    expect(splitExamples(examples, every)).toEqual({ train, test });
  });

  it("returns two empty lists without examples", () => {
    expect(splitExamples([], 5)).toEqual({ train: [], test: [] });
  });

  it("gives the same split every time", () => {
    const examples = Array.from({ length: 50 }, (_, i) => `q${i}`);
    expect(splitExamples(examples, 5)).toEqual(splitExamples(examples, 5));
    expect(splitExamples(examples, 5).test).toHaveLength(10);
  });

  it("works with objects and doesn't change the list", () => {
    const examples = [{ q: "a" }, { q: "b" }, { q: "c" }];
    const { train, test } = splitExamples(examples, 3);
    expect(train).toEqual([{ q: "a" }, { q: "b" }]);
    expect(test[0]).toBe(examples[2]);
    expect(examples).toHaveLength(3);
  });
});
