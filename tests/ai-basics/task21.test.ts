import { describe, expect, it } from "vitest";
import { play } from "../../src/ai-basics/task21/play";

// Tests 1-4 are the examples in task21.md, with the same data. Every test checks only the answers, what the model got and the cache at the end.
// npm run test:basics:21 1 runs only test 1; npm run try:basics:21 1 runs the same questions without the tests.

describe("BASIC-021", () => {
  it("1. Example 1: the same question twice", async () => {
    expect(await play([], ["How long?", "How long?"], { "How long?": "5 days" })).toEqual({
      answers: ["5 days", "5 days"],
      modelGot: ["How long?"],
      cacheAtTheEnd: [["How long?", "5 days"]],
    });
  });

  it("2. Example 2: already in the cache", async () => {
    expect(await play([["How long?", "old"]], ["How long?"], { "How long?": "new" })).toEqual({
      answers: ["old"],
      modelGot: [],
      cacheAtTheEnd: [["How long?", "old"]],
    });
  });

  it("3. Example 3: two different questions", async () => {
    expect(await play([], ["How long?", "How much?"], { "How long?": "5 days", "How much?": "10 euro" })).toEqual({
      answers: ["5 days", "10 euro"],
      modelGot: ["How long?", "How much?"],
      cacheAtTheEnd: [["How long?", "5 days"], ["How much?", "10 euro"]],
    });
  });

  it("4. Example 4: two questions, each twice", async () => {
    expect(await play([], ["a?", "b?", "a?", "b?"], { "a?": "A", "b?": "B" })).toEqual({
      answers: ["A", "B", "A", "B"],
      modelGot: ["a?", "b?"],
      cacheAtTheEnd: [["a?", "A"], ["b?", "B"]],
    });
  });
});
