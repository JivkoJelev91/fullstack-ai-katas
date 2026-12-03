import { describe, expect, it } from "vitest";
import { costByModel } from "../../src/ai-basics/task2/task2";

const prices = { small: { input: 1, output: 4 }, big: { input: 5, output: 20 } };
const million = 1_000_000;

describe("BASIC-002", () => {
  it("adds the calls of the same model together", () => {
    const calls = [
      { model: "small", inputTokens: million, outputTokens: 0 },
      { model: "big", inputTokens: million, outputTokens: million },
      { model: "small", inputTokens: million, outputTokens: million },
    ];
    expect(costByModel(calls, prices)).toEqual({ small: 6, big: 25 });
  });

  it("uses different prices for input and output", () => {
    expect(costByModel([{ model: "big", inputTokens: 0, outputTokens: million }], prices)).toEqual({ big: 20 });
  });

  it("works for less than 1 million tokens", () => {
    const costs = costByModel([{ model: "small", inputTokens: 500_000, outputTokens: 0 }], prices);
    expect(costs.small).toBeCloseTo(0.5);
  });

  it("returns {} when there are no calls", () => {
    expect(costByModel([], prices)).toEqual({});
  });
});
