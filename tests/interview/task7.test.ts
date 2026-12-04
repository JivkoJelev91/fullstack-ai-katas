import { describe, expect, it } from "vitest";
import { stepOrder } from "../../src/interview/task7/task7";

describe("INT-007", () => {
  it("puts every step after the ones it needs", () => {
    const steps = [
      { name: "email", needs: ["hotel", "flight"] },
      { name: "hotel", needs: ["flight"] },
      { name: "flight", needs: [] },
    ];
    expect(stepOrder(steps)).toEqual(["flight", "hotel", "email"]);
  });

  it("takes the first ready step in the list", () => {
    const steps = [
      { name: "a", needs: ["c"] },
      { name: "b", needs: [] },
      { name: "c", needs: [] },
      { name: "d", needs: [] },
    ];
    expect(stepOrder(steps)).toEqual(["b", "c", "a", "d"]);
  });

  it("throws for a circle", () => {
    expect(() => stepOrder([{ name: "a", needs: ["b"] }, { name: "b", needs: ["a"] }])).toThrow(/^Circle$/);
  });

  it.each([
    ["no steps", [], []],
    ["nothing to wait for", [["a"], ["b"], ["c"]], ["a", "b", "c"]],
    ["a long line", [["c", "b"], ["b", "a"], ["a"]], ["a", "b", "c"]],
    ["two need the same step", [["x", "z"], ["y", "z"], ["z"]], ["z", "x", "y"]],
  ] as Array<[string, string[][], string[]]>)("%s", (_name, rows, expected) => {
    expect(stepOrder(rows.map(([name, ...needs]) => ({ name: name!, needs })))).toEqual(expected);
  });

  it("throws for a circle of three, also when another step is fine", () => {
    const steps = [{ name: "ok", needs: [] }, { name: "a", needs: ["b"] }, { name: "b", needs: ["c"] }, { name: "c", needs: ["a"] }];
    expect(() => stepOrder(steps)).toThrow(/^Circle$/);
  });
});
