import { describe, expect, it } from "vitest";
import { whatChanged } from "../../src/rag/task2/task2";

describe("RAG-002", () => {
  it("finds the new, changed and removed documents", () => {
    expect(whatChanged({ a: "cats", b: "dogs", c: "birds" }, { a: "cats", b: "wolves", d: "fish" })).toEqual({ embed: ["b", "d"], remove: ["c"] });
  });

  it.each([
    ["nothing is changed", { a: "1" }, { a: "1" }, [], []],
    ["everything is new", {}, { a: "1", b: "2" }, ["a", "b"], []],
    ["everything is gone", { a: "1", b: "2" }, {}, [], ["a", "b"]],
    ["one is changed", { a: "1", b: "2" }, { a: "1", b: "3" }, ["b"], []],
    ["one becomes another", { a: "1" }, { b: "1" }, ["b"], ["a"]],
  ] as Array<[string, Record<string, string>, Record<string, string>, string[], string[]]>)("%s", (_name, saved, now, embed, remove) => {
    expect(whatChanged(saved, now)).toEqual({ embed, remove });
  });
});
