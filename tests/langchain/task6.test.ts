import { describe, expect, it } from "vitest";
import { choosePath } from "../../src/langchain/task6/task6";

// Tests 1-4 are the examples in task6.md, with the same data. Every test checks only what choosePath returns.
// npm run test:langchain:6 1 runs only test 1; npm run try:langchain:6 1 runs the same call without the tests.

describe("LC-006", () => {
  it("1. Example 1: amount 20 → pay", () => {
    expect(choosePath({ amount: 20 })).toEqual("pay");
  });

  it("2. Example 2: amount 50 → pay", () => {
    expect(choosePath({ amount: 50 })).toEqual("pay");
  });

  it("3. Example 3: amount 50.5 → askHuman", () => {
    expect(choosePath({ amount: 50.5 })).toEqual("askHuman");
  });

  it("4. Example 4: amount 900 → askHuman", () => {
    expect(choosePath({ amount: 900 })).toEqual("askHuman");
  });
});
