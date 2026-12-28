import { describe, expect, it } from "vitest";
import { play } from "../../src/ai-basics/task21/play";

// Tests 1-4 are the examples in task21.md, with the same data. Every test checks only what the calls of cachedAsk returned.
// npm run test:basics:21 1 runs only test 1; npm run try:basics:21 1 runs the same questions without the tests.

describe("BASIC-021", () => {
  it("1. Example 1: the same question twice", async () => {
    expect(await play([["Where are you?", "Sofia"]], ["How long?", "How long?"], { "How long?": "5 days" })).toEqual(["5 days (call 1)", "5 days (call 1)"]);
  });

  it("2. Example 2: already in the cache", async () => {
    expect(await play([["How long?", "old"]], ["How long?"], { "How long?": "new" })).toEqual(["old"]);
  });

  it("3. Example 3: two different questions, the first one again", async () => {
    expect(await play([["Where are you?", "Sofia"]], ["How long?", "How much?", "How long?"], { "How long?": "5 days", "How much?": "10 euro" })).toEqual(["5 days (call 1)", "10 euro (call 2)", "5 days (call 1)"]);
  });

  it("4. Example 4: one saved question and two new ones", async () => {
    expect(await play([["c?", "C"]], ["a?", "b?", "c?", "a?", "b?"], { "a?": "A", "b?": "B" })).toEqual(["A (call 1)", "B (call 2)", "C", "A (call 1)", "B (call 2)"]);
  });
});
