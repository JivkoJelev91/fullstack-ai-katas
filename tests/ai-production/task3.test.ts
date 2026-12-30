import { describe, expect, it } from "vitest";
import { play } from "../../src/ai-production/task3/play";

// Tests 1-6 are the examples in task3.md, with the same data. Every test checks only what the calls of askOnce returned.
// npm run test:aiops:3 1 runs only test 1; npm run try:aiops:3 1 runs the same questions without the tests.

describe("AIOPS-003", () => {
  it("1. Example 1: two users at once, one call", async () => {
    expect(await play([["Where?", "Sofia"]], [["How long?", "How long?"]])).toEqual([["answer to How long? (call 1)", "answer to How long? (call 1)"]]);
  });

  it("2. Example 2: a later question needs a new call", async () => {
    expect(await play([["Where?", "Sofia"]], [["How long?", "How long?"], ["How long?"]])).toEqual([["answer to How long? (call 1)", "answer to How long? (call 1)"], ["answer to How long? (call 2)"]]);
  });

  it("3. Example 3: two different questions, then one again", async () => {
    expect(await play([["Where?", "Sofia"]], [["a", "b", "a"], ["b"]])).toEqual([["answer to a (call 1)", "answer to b (call 2)", "answer to a (call 1)"], ["answer to b (call 3)"]]);
  });

  it("4. Example 4: a promise already in running", async () => {
    expect(await play([["a", "ready"]], [["a"], ["a"]])).toEqual([["ready"], ["ready"]]);
  });

  it("5. Example 5: five users at once, one call", async () => {
    expect(await play([["Where?", "Sofia"]], [["a", "a", "a", "a", "a"]])).toEqual([["answer to a (call 1)", "answer to a (call 1)", "answer to a (call 1)", "answer to a (call 1)", "answer to a (call 1)"]]);
  });

  it("6. Example 6: the first call fails, a later question asks again", async () => {
    const down = new Error("model is down");
    expect(await play([["Where?", "Sofia"]], [["a", "a"], ["a"]], down)).toEqual([[down, down], ["answer to a (call 2)"]]);
  });
});
