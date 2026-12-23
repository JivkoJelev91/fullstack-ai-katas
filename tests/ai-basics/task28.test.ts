import { describe, expect, it } from "vitest";
import { report } from "../../src/ai-basics/task28/task28";

// Tests 1-5 are the examples in task28.md, with the same data. Every test checks only what report returns.
// npm run test:basics:28 1 runs only test 1; npm run try:basics:28 1 runs the same call without the tests.

describe("BASIC-028", () => {
  it("1. Example 1: three runs", () => {
    expect(report([{ passed: true, inputTokens: 250000, outputTokens: 125000, ms: 800 }, { passed: false, inputTokens: 500000, outputTokens: 250000, ms: 1300 }, { passed: true, inputTokens: 250000, outputTokens: 125000, ms: 950 }], { input: 2, output: 8 })).toEqual({ passed: 2, total: 3, cost: 6, averageMs: 1017 });
  });

  it("2. Example 2: input has its own price", () => {
    expect(report([{ passed: true, inputTokens: 1000000, outputTokens: 0, ms: 100 }], { input: 3, output: 15 })).toEqual({ passed: 1, total: 1, cost: 3, averageMs: 100 });
  });

  it("3. Example 3: 100.67 ms → 101", () => {
    expect(report([{ passed: false, inputTokens: 0, outputTokens: 0, ms: 100 }, { passed: true, inputTokens: 0, outputTokens: 0, ms: 101 }, { passed: false, inputTokens: 0, outputTokens: 0, ms: 101 }], { input: 2, output: 8 })).toEqual({ passed: 1, total: 3, cost: 0, averageMs: 101 });
  });

  it("4. Example 4: 10.5 ms → 11", () => {
    expect(report([{ passed: true, inputTokens: 0, outputTokens: 0, ms: 10 }, { passed: true, inputTokens: 0, outputTokens: 0, ms: 11 }], { input: 2, output: 8 })).toEqual({ passed: 2, total: 2, cost: 0, averageMs: 11 });
  });

  it("5. Example 5: the cost is not rounded", () => {
    expect(report([{ passed: false, inputTokens: 1, outputTokens: 0, ms: 5 }], { input: 2, output: 8 })).toEqual({ passed: 0, total: 1, cost: 0.000002, averageMs: 5 });
  });
});
