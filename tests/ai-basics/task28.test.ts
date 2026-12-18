import { describe, expect, it } from "vitest";
import { report } from "../../src/ai-basics/task28/task28";

const price = { input: 3, output: 15 };

describe("BASIC-028", () => {
  it("counts, adds the cost and the average time", () => {
    const runs = [
      { passed: true, inputTokens: 2000, outputTokens: 500, ms: 800 },
      { passed: false, inputTokens: 3000, outputTokens: 1500, ms: 1300 },
      { passed: true, inputTokens: 1000, outputTokens: 1000, ms: 950 },
    ];
    const result = report(runs, price);
    expect(result).toMatchObject({ passed: 2, total: 3, averageMs: 1017 });
    expect(result.cost).toBeCloseTo(0.063, 10);
  });

  it("returns zeros without runs", () => {
    expect(report([], price)).toEqual({ passed: 0, total: 0, cost: 0, averageMs: 0 });
  });

  it("uses different prices for input and output", () => {
    const only = (inputTokens: number, outputTokens: number) => report([{ passed: true, inputTokens, outputTokens, ms: 100 }], price).cost;
    expect(only(1_000_000, 0)).toBeCloseTo(3);
    expect(only(0, 1_000_000)).toBeCloseTo(15);
  });

  it.each([
    ["one run", [100], 100],
    ["100.33 → 100", [100, 100, 101], 100],
    ["100.67 → 101", [100, 101, 101], 101],
    ["10.5 → 11", [10, 11], 11],
    ["four runs", [200, 400, 600, 900], 525],
  ])("averageMs: %s", (_name, times, expected) => {
    const runs = times.map((ms) => ({ passed: false, inputTokens: 0, outputTokens: 0, ms }));
    expect(report(runs, price).averageMs).toBe(expected);
  });

  it("counts only the runs that passed", () => {
    const runs = [true, false, false, true, true].map((passed) => ({ passed, inputTokens: 0, outputTokens: 0, ms: 1 }));
    expect(report(runs, price)).toMatchObject({ passed: 3, total: 5 });
  });

  it("doesn't round the cost", () => {
    expect(report([{ passed: true, inputTokens: 1, outputTokens: 0, ms: 1 }], price).cost).toBeCloseTo(0.000003, 10);
  });
});
