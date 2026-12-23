import { describe, expect, it } from "vitest";
import { whatDropped } from "../../src/ai-production/task4/task4";

// Tests 1-5 are the examples in task4.md, with the same data. Every test checks only what whatDropped returns.
// npm run test:aiops:4 1 runs only test 1; npm run try:aiops:4 1 runs the same call without the tests.

describe("AIOPS-004", () => {
  it("1. Example 1: { correct: 90, polite: 80, short: 70 }, { correct: 85, polite: 78, short: 95 }, 2", () => {
    expect(whatDropped({ correct: 90, polite: 80, short: 70 }, { correct: 85, polite: 78, short: 95 }, 2)).toEqual(["correct"]);
  });

  it("2. Example 2: { a: 10, b: 10 }, { a: 5, b: 5 }, 2", () => {
    expect(whatDropped({ a: 10, b: 10 }, { a: 5, b: 5 }, 2)).toEqual(["a", "b"]);
  });

  it("3. Example 3: { a: 10 }, { a: 7 }, 3", () => {
    expect(whatDropped({ a: 10 }, { a: 7 }, 3)).toEqual([]);
  });

  it("4. Example 4: { a: 10 }, { a: 6 }, 3", () => {
    expect(whatDropped({ a: 10 }, { a: 6 }, 3)).toEqual(["a"]);
  });

  it("5. Example 5: { a: 10, b: 10 }, { a: 9, b: 11 }, 0", () => {
    expect(whatDropped({ a: 10, b: 10 }, { a: 9, b: 11 }, 0)).toEqual(["a"]);
  });
});
