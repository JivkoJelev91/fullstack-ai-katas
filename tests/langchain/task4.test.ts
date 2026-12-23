import { describe, expect, it } from "vitest";
import { play } from "../../src/langchain/task4/play";

// Tests 1-3 are the examples in task4.md, with the same data. Every test checks only the messages after every call, in order.
// npm run test:langchain:4 1 runs only test 1; npm run try:langchain:4 1 runs the same call without the tests.

describe("LC-004", () => {
  it("1. Example 1: ann, ann again, bob", async () => {
    expect(await play([["ann", ["Hi"]], ["ann", ["Bye"]], ["bob", ["Hello"]]])).toEqual([
  ["Hi", "I have 1 messages"],
  ["Hi", "I have 1 messages", "Bye", "I have 3 messages"],
  ["Hello", "I have 1 messages"],
]);
  }, 20_000);

  it("2. Example 2: two messages in one call", async () => {
    expect(await play([["shop", ["Hi", "Are you there?"]], ["shop", ["Thanks"]]])).toEqual([
  ["Hi", "Are you there?", "I have 2 messages"],
  ["Hi", "Are you there?", "I have 2 messages", "Thanks", "I have 4 messages"],
]);
  }, 20_000);

  it("3. Example 3: ann, bob, ann", async () => {
    expect(await play([["ann", ["One"]], ["bob", ["Two"]], ["ann", ["Three"]]])).toEqual([
  ["One", "I have 1 messages"],
  ["Two", "I have 1 messages"],
  ["One", "I have 1 messages", "Three", "I have 3 messages"],
]);
  }, 20_000);
});
