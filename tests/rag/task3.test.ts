import { describe, expect, it } from "vitest";
import { joinResults } from "../../src/rag/task3/task3";

describe("RAG-003", () => {
  it("adds the points of both lists", () => {
    expect(joinResults(["a", "b", "c"], ["c", "a"])).toEqual(["a", "c", "b"]);
  });

  it.each([
    [["a", "b"], ["b"], ["b", "a"]],
    [["a", "b", "c"], ["b"], ["b", "a", "c"]],
    [["a"], [], ["a"]],
    [[], ["x", "y"], ["x", "y"]],
    [["a", "b"], ["a", "b"], ["a", "b"]],
    [[], [], []],
  ] as string[][][])("%j and %j → %j", (byWords, byMeaning, expected) => {
    expect(joinResults(byWords!, byMeaning!)).toEqual(expected);
  });
});
