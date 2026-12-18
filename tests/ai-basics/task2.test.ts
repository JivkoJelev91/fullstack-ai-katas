import { describe, expect, it } from "vitest";
import { costByModel } from "../../src/ai-basics/task2/task2";

const prices = { "claude-haiku-5-5": { input: 1, output: 4 }, "claude-opus-5-5": { input: 5, output: 20 } };
const million = 1_000_000;

describe("BASIC-002", () => {
  it("adds the calls of the same model together", () => {
    const calls = [
      { model: "claude-haiku-5-5", inputTokens: 2 * million, outputTokens: 0 },
      { model: "claude-opus-5-5", inputTokens: 3 * million, outputTokens: 5 * million },
      { model: "claude-haiku-5-5", inputTokens: 6 * million, outputTokens: 7 * million },
    ];
    expect(costByModel(calls, prices)).toEqual({ "claude-haiku-5-5": 36, "claude-opus-5-5": 115 });
  });

  it("uses different prices for input and output", () => {
    expect(costByModel([{ model: "claude-opus-5-5", inputTokens: 0, outputTokens: million }], prices)).toEqual({ "claude-opus-5-5": 20 });
  });

  it("works for less than 1 million tokens", () => {
    const costs = costByModel([{ model: "claude-haiku-5-5", inputTokens: 500_000, outputTokens: 0 }], prices);
    expect(costs["claude-haiku-5-5"]).toBeCloseTo(0.5);
  });

  it("returns {} when there are no calls", () => {
    expect(costByModel([], prices)).toEqual({});
  });

  it.each([
    ["only input", [{ model: "claude-haiku-5-5", inputTokens: million, outputTokens: 0 }], { "claude-haiku-5-5": 1 }],
    ["two models", [{ model: "claude-opus-5-5", inputTokens: million, outputTokens: 0 }, { model: "claude-haiku-5-5", inputTokens: 0, outputTokens: million }], { "claude-opus-5-5": 5, "claude-haiku-5-5": 4 }],
    ["three calls of one model", Array(3).fill({ model: "claude-opus-5-5", inputTokens: million, outputTokens: 0 }), { "claude-opus-5-5": 15 }],
    ["a call without tokens", [{ model: "claude-haiku-5-5", inputTokens: 0, outputTokens: 0 }], { "claude-haiku-5-5": 0 }],
  ])("%s", (_name, calls, expected) => {
    expect(costByModel(calls, prices)).toEqual(expected);
  });

  it("adds part of a million output tokens", () => {
    const costs = costByModel([{ model: "claude-opus-5-5", inputTokens: 0, outputTokens: 250_000 }, { model: "claude-opus-5-5", inputTokens: 100_000, outputTokens: 0 }], prices);
    expect(costs["claude-opus-5-5"]).toBeCloseTo(5.5);
  });
});
