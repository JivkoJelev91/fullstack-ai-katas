import { describe, expect, it } from "vitest";
import { scoreByCategory } from "../../src/ai-basics/task15/task15";

const right = (category: string) => ({ category, expected: "a", actual: "a" });
const wrong = (category: string) => ({ category, expected: "a", actual: "b" });

describe("BASIC-015", () => {
  it("returns the percent for every category", () => {
    expect(
      scoreByCategory([
        { category: "billing", expected: "refund", actual: "refund" },
        { category: "billing", expected: "cancel", actual: "refund" },
        { category: "bug", expected: "crash", actual: "crash" },
      ]),
    ).toEqual({ billing: 50, bug: 100 });
  });

  it("returns 0 when every answer is wrong", () => {
    expect(scoreByCategory([wrong("bug"), wrong("bug")])).toEqual({ bug: 0 });
  });

  it("counts a category that appears in different places", () => {
    expect(scoreByCategory([right("bug"), right("billing"), right("bug"), wrong("bug"), wrong("bug")]).bug).toBe(50);
  });

  it("returns {} when there are no results", () => {
    expect(scoreByCategory([])).toEqual({});
  });

  it.each([
    ["all right", [right("a"), right("a"), right("a")], { a: 100 }],
    ["3 of 4", [right("a"), wrong("a"), right("a"), right("a")], { a: 75 }],
    ["three categories", [right("a"), wrong("b"), right("c"), wrong("c")], { a: 100, b: 0, c: 50 }],
  ])("%s", (_name, results, expected) => {
    expect(scoreByCategory(results)).toEqual(expected);
  });

  it("doesn't round", () => {
    expect(scoreByCategory([right("a"), wrong("a"), wrong("a")]).a).toBeCloseTo(33.3333, 3);
  });
});
