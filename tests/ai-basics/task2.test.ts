import { describe, expect, it } from "vitest";
import { costByModel } from "../../src/ai-basics/task2/task2";

const prices = { small: { input: 1, output: 4 }, big: { input: 5, output: 20 } };
const million = 1_000_000;

describe("BASIC-002", () => {
  it("adds the calls of the same model together", () => {
    const calls = [
      { model: "small", inputTokens: 2 * million, outputTokens: 0 },
      { model: "big", inputTokens: 3 * million, outputTokens: 5 * million },
      { model: "small", inputTokens: 6 * million, outputTokens: 7 * million },
    ];
    expect(costByModel(calls, prices)).toEqual({ small: 36, big: 115 });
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

  it.each([
    ["only input", [{ model: "small", inputTokens: million, outputTokens: 0 }], { small: 1 }],
    ["two models", [{ model: "big", inputTokens: million, outputTokens: 0 }, { model: "small", inputTokens: 0, outputTokens: million }], { big: 5, small: 4 }],
    ["three calls of one model", Array(3).fill({ model: "big", inputTokens: million, outputTokens: 0 }), { big: 15 }],
    ["a call without tokens", [{ model: "small", inputTokens: 0, outputTokens: 0 }], { small: 0 }],
  ])("%s", (_name, calls, expected) => {
    expect(costByModel(calls, prices)).toEqual(expected);
  });

  it("adds part of a million output tokens", () => {
    const costs = costByModel([{ model: "big", inputTokens: 0, outputTokens: 250_000 }, { model: "big", inputTokens: 100_000, outputTokens: 0 }], prices);
    expect(costs.big).toBeCloseTo(5.5);
  });
});
