import { describe, expect, it } from "vitest";
import { whatDropped } from "../../src/ai-production/task4/task4";

describe("AIOPS-004", () => {
  it("returns only the scores that dropped too much", () => {
    expect(whatDropped({ correct: 90, polite: 80, short: 70 }, { correct: 85, polite: 78, short: 95 }, 2)).toEqual(["correct"]);
  });

  it.each([
    ["nothing dropped", { a: 1, b: 2 }, { a: 1, b: 2 }, 0, []],
    ["everything dropped", { a: 10, b: 10 }, { a: 5, b: 5 }, 2, ["a", "b"]],
    ["exactly as much as allowed", { a: 10 }, { a: 7 }, 3, []],
    ["one more than allowed", { a: 10 }, { a: 6 }, 3, ["a"]],
    ["no drop is allowed", { a: 10, b: 10 }, { a: 9, b: 11 }, 0, ["a"]],
  ] as Array<[string, Record<string, number>, Record<string, number>, number, string[]]>)("%s", (_name, before, after, allowed, expected) => {
    expect(whatDropped(before, after, allowed)).toEqual(expected);
  });
});
