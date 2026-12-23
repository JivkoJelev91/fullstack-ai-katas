import { describe, expect, it } from "vitest";
import { play } from "../../src/backend/task11/play";

// Tests 1-6 are the examples in task11.md, with the same data. Every test checks only what the calls of allow return.
// npm run test:backend:11 1 runs only test 1; npm run try:backend:11 1 runs the same calls without the tests.

describe("BACKEND-011", () => {
  it("1. Example 1: limit 2, ann and bob", () => {
    expect(play(2, [["ann", 0], ["ann", 10], ["ann", 20], ["bob", 20], ["ann", 60]])).toEqual([true, true, false, true, true]);
  });

  it("2. Example 2: second 59 is the same minute", () => {
    expect(play(1, [["ann", 0], ["ann", 59], ["ann", 60]])).toEqual([true, false, true]);
  });

  it("3. Example 3: the minute starts with the first request", () => {
    expect(play(1, [["ann", 30], ["ann", 80], ["ann", 90]])).toEqual([true, false, true]);
  });

  it("4. Example 4: a new minute has the whole limit", () => {
    expect(play(2, [["ann", 0], ["ann", 1], ["ann", 2], ["ann", 60], ["ann", 61], ["ann", 62]])).toEqual([true, true, false, true, true, false]);
  });

  it("5. Example 5: a limited user doesn't stop the others", () => {
    expect(play(1, [["ann", 0], ["ann", 0], ["bob", 0], ["eve", 0]])).toEqual([true, false, true, true]);
  });

  it("6. Example 6: limit 3", () => {
    expect(play(3, [["ann", 0], ["ann", 1], ["ann", 2], ["ann", 3]])).toEqual([true, true, true, false]);
  });
});
