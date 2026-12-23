import { describe, expect, it } from "vitest";
import { busyHours } from "../../src/interview/task4/task4";

// Tests 1-4 are the examples in task4.md, with the same data. Every test checks only what busyHours returns.
// npm run test:interview:4 1 runs only test 1; npm run try:interview:4 1 runs the same call without the tests.

describe("INT-004", () => {
  it("1. Example 1: two overlap, one is alone", () => {
    expect(busyHours([[14, 15], [10, 12], [9, 11]])).toEqual([[9, 12], [14, 15]]);
  });

  it("2. Example 2: two that touch", () => {
    expect(busyHours([[9, 10], [10, 11]])).toEqual([[9, 11]]);
  });

  it("3. Example 3: one inside the other", () => {
    expect(busyHours([[9, 17], [10, 11]])).toEqual([[9, 17]]);
  });

  it("4. Example 4: three in a chain, one is alone", () => {
    expect(busyHours([[13, 15], [16, 18], [8, 9], [14, 16]])).toEqual([[8, 9], [13, 18]]);
  });
});
