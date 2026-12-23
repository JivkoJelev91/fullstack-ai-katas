import { describe, expect, it } from "vitest";
import { scoreByCategory } from "../../src/ai-basics/task15/task15";

// Tests 1-4 are the examples in task15.md, with the same data. Every test checks only what scoreByCategory returns.
// npm run test:basics:15 1 runs only test 1; npm run try:basics:15 1 runs the same call without the tests.

describe("BASIC-015", () => {
  it("1. Example 1: billing 1 of 2, bug 1 of 1", () => {
    expect(scoreByCategory([{ category: "billing", expected: "refund", actual: "refund" }, { category: "billing", expected: "cancel", actual: "refund" }, { category: "bug", expected: "crash", actual: "crash" }])).toEqual({ billing: 50, bug: 100 });
  });

  it("2. Example 2: a category with no correct answers", () => {
    expect(scoreByCategory([{ category: "a", expected: "yes", actual: "yes" }, { category: "b", expected: "yes", actual: "no" }, { category: "c", expected: "yes", actual: "yes" }, { category: "c", expected: "yes", actual: "no" }])).toEqual({ a: 100, b: 0, c: 50 });
  });

  it("3. Example 3: 1 of 8, not rounded", () => {
    expect(scoreByCategory([{ category: "a", expected: "yes", actual: "yes" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }, { category: "a", expected: "yes", actual: "no" }])).toEqual({ a: 12.5 });
  });

  it("4. Example 4: one category in different places", () => {
    expect(scoreByCategory([{ category: "bug", expected: "crash", actual: "crash" }, { category: "billing", expected: "refund", actual: "refund" }, { category: "bug", expected: "crash", actual: "crash" }, { category: "bug", expected: "slow", actual: "crash" }, { category: "bug", expected: "login", actual: "crash" }])).toEqual({ bug: 50, billing: 100 });
  });
});
