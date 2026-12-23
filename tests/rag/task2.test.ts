import { describe, expect, it } from "vitest";
import { whatChanged } from "../../src/rag/task2/task2";

// Tests 1-4 are the examples in task2.md, with the same data. Every test checks only what whatChanged returns.
// npm run test:rag:2 1 runs only test 1; npm run try:rag:2 1 runs the same call without the tests.

describe("RAG-002", () => {
  it("1. Example 1: { a: \"cats\", b: \"dogs\", c: \"birds\" }, { a: \"cats\", b: \"wolves\", d: \"fish\" }", () => {
    expect(whatChanged({ a: "cats", b: "dogs", c: "birds" }, { a: "cats", b: "wolves", d: "fish" })).toEqual({ embed: ["b", "d"], remove: ["c"] });
  });

  it("2. Example 2: { a: \"cats\" }, { a: \"cats\" }", () => {
    expect(whatChanged({ a: "cats" }, { a: "cats" })).toEqual({ embed: [], remove: [] });
  });

  it("3. Example 3: { a: \"cats\" }, { b: \"cats\" }", () => {
    expect(whatChanged({ a: "cats" }, { b: "cats" })).toEqual({ embed: ["b"], remove: ["a"] });
  });

  it("4. Example 4: { a: \"cats\", b: \"dogs\" }, { a: \"lions\", b: \"wolves\" }", () => {
    expect(whatChanged({ a: "cats", b: "dogs" }, { a: "lions", b: "wolves" })).toEqual({ embed: ["a", "b"], remove: [] });
  });
});
