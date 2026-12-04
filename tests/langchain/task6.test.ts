import { describe, expect, it } from "vitest";
import { choosePath, graph } from "../../src/langchain/task6/task6";

describe("LC-006", () => {
  it.each([
    [50, "pay", "paid"],
    [51, "askHuman", "waiting for a person"],
  ])("amount %d → %s", async (amount, node, result) => {
    expect(choosePath({ amount, result: "" })).toBe(node);
    expect(await graph.invoke({ amount })).toEqual({ amount, result });
  }, 20_000);

  it.each([
    [0, "pay", "paid"],
    [1, "pay", "paid"],
    [50.5, "askHuman", "waiting for a person"],
    [1000, "askHuman", "waiting for a person"],
  ])("amount %d → %s", async (amount, node, result) => {
    expect(choosePath({ amount, result: "" })).toBe(node);
    expect(await graph.invoke({ amount })).toEqual({ amount, result });
  }, 20_000);
});
