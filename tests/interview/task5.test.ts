import { describe, expect, it } from "vitest";
import { play } from "../../src/interview/task5/play";

// Tests 1-4 are the examples in task5.md, with the same data. Every test checks only what the calls of get returned, in order.
// npm run test:interview:5 1 runs only test 1; npm run try:interview:5 1 runs the same call without the tests.

describe("INT-005", () => {
  it("1. Example 1: limit 2: get counts as using", () => {
    expect(play(2, [["set", "a", "1"], ["set", "b", "2"], ["get", "a"], ["set", "c", "3"], ["get", "a"], ["get", "b"], ["get", "c"]])).toEqual(["1", "1", undefined, "3"]);
  });

  it("2. Example 2: limit 2: set counts as using", () => {
    expect(play(2, [["set", "a", "1"], ["set", "b", "2"], ["set", "a", "new"], ["set", "c", "3"], ["get", "a"], ["get", "b"], ["get", "c"]])).toEqual(["new", undefined, "3"]);
  });

  it("3. Example 3: limit 3: replacing removes nothing, d removes c", () => {
    expect(play(3, [["set", "a", "1"], ["set", "b", "2"], ["set", "c", "3"], ["set", "b", "two"], ["get", "a"], ["set", "d", "4"], ["get", "a"], ["get", "b"], ["get", "c"], ["get", "d"]])).toEqual(["1", "1", "two", undefined, "4"]);
  });

  it("4. Example 4: limit 1", () => {
    expect(play(1, [["set", "a", "1"], ["get", "a"], ["set", "b", "2"], ["get", "a"], ["get", "b"]])).toEqual(["1", undefined, "2"]);
  });
});
