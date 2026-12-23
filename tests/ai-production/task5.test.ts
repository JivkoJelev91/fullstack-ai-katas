import { describe, expect, it } from "vitest";
import { pickModel } from "../../src/ai-production/task5/task5";

// Tests 1-5 are the examples in task5.md, with the same data. Every test checks only what pickModel returns.
// npm run test:aiops:5 1 runs only test 1; npm run try:aiops:5 1 runs the same call without the tests.

describe("AIOPS-005", () => {
  it("1. Example 1: 1205, 10", () => {
    expect(pickModel(1205, 10)).toEqual("new");
  });

  it("2. Example 2: 1210, 10", () => {
    expect(pickModel(1210, 10)).toEqual("old");
  });

  it("3. Example 3: 1299, 100", () => {
    expect(pickModel(1299, 100)).toEqual("new");
  });

  it("4. Example 4: 142, 42", () => {
    expect(pickModel(142, 42)).toEqual("old");
  });

  it("5. Example 5: 1200, 0", () => {
    expect(pickModel(1200, 0)).toEqual("old");
  });
});
