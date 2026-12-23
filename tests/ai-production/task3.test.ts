import { describe, expect, it } from "vitest";
import { play } from "../../src/ai-production/task3/play";

// Tests 1-5 are the examples in task3.md, with the same data. Every test checks only the answers, what ask got and what is left in running.
// npm run test:aiops:3 1 runs only test 1; npm run try:aiops:3 1 runs the same questions without the tests.

const a = "answer to a";
const howLong = "answer to How long?";

describe("AIOPS-003", () => {
  it("1. Example 1: two users at once, one call", async () => {
    expect(await play([], [["How long?", "How long?"]])).toEqual({ answers: [[howLong, howLong]], asked: ["How long?"], runningAtTheEnd: [] });
  });

  it("2. Example 2: five users at once, one call", async () => {
    expect(await play([], [["a", "a", "a", "a", "a"]])).toEqual({ answers: [[a, a, a, a, a]], asked: ["a"], runningAtTheEnd: [] });
  });

  it("3. Example 3: two different questions", async () => {
    expect(await play([], [["a", "b"]])).toEqual({ answers: [[a, "answer to b"]], asked: ["a", "b"], runningAtTheEnd: [] });
  });

  it("4. Example 4: a promise already in running", async () => {
    expect(await play([["a", "ready"]], [["a"]])).toEqual({ answers: [["ready"]], asked: [], runningAtTheEnd: ["a"] });
  });

  it("5. Example 5: a later question needs a new call", async () => {
    expect(await play([], [["How long?", "How long?"], ["How long?"]])).toEqual({
      answers: [[howLong, howLong], [howLong]],
      asked: ["How long?", "How long?"],
      runningAtTheEnd: [],
    });
  });
});
