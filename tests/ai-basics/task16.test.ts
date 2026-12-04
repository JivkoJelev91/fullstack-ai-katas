import { describe, expect, it } from "vitest";
import { findRegressions } from "../../src/ai-basics/task16/task16";

const passed = (id: string) => ({ id, passed: true });
const failed = (id: string) => ({ id, passed: false });

describe("BASIC-016", () => {
  it("returns only the examples that got worse", () => {
    const before = [passed("e1"), passed("e2"), failed("e3")];
    const after = [passed("e3"), failed("e2"), passed("e1"), failed("e4")];
    expect(findRegressions(before, after)).toEqual(["e2"]);
  });

  it("returns them in the order of after", () => {
    expect(findRegressions([passed("a"), passed("b")], [failed("b"), failed("a")])).toEqual(["b", "a"]);
  });

  it("ignores an example that failed before too", () => {
    expect(findRegressions([failed("a")], [failed("a")])).toEqual([]);
  });

  it("ignores an example that is missing in after", () => {
    expect(findRegressions([passed("a")], [])).toEqual([]);
  });

  it.each([
    ["everything still passes", [passed("a"), passed("b")], [passed("a"), passed("b")], []],
    ["one is fixed", [failed("a")], [passed("a")], []],
    ["everything is broken", [passed("a"), passed("b"), passed("c")], [failed("a"), failed("b"), failed("c")], ["a", "b", "c"]],
    ["a new example fails", [], [failed("a")], []],
  ])("%s", (_name, before, after, expected) => {
    expect(findRegressions(before, after)).toEqual(expected);
  });
});
