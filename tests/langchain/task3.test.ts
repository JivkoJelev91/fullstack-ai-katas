import { describe, expect, it } from "vitest";
import { buildGraph } from "../../src/langchain/task3/task3";

// Typed loosely, because the empty starter returns nothing yet.
const build = buildGraph as () => any;

describe("LC-003", () => {
  it.each([
    [30, 120],
    [80, 160],
  ])("%d → %d", async (number, expected) => {
    expect(await build().invoke({ number })).toEqual({ number: expected });
  }, 20_000);

  it.each([
    [1, 128],
    [50, 100],
    [99, 198],
    [100, 200],
    [64, 128],
  ])("%d → %d", async (number, expected) => {
    expect(await build().invoke({ number })).toEqual({ number: expected });
  }, 20_000);
});
