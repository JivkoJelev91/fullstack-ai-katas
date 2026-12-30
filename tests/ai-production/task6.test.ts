import { describe, expect, it } from "vitest";
import { spansOf } from "../../src/ai-production/task6/trace";

// Tests 1-3 are the examples in task6.md, with the same data. Every test checks only the trace: the spans that traceRun ended.
// npm run test:aiops:6 1 runs only test 1; npm run try:aiops:6 1 runs the same call without the tests.

const step = (name: string, cost: number) => ({ name, parent: "agent.run", attributes: { "cost.usd": cost } });
const run = { name: "agent.run", parent: null, attributes: {} };

describe("AIOPS-006", () => {
  it("1. Example 1: two steps", async () => {
    expect(await spansOf([["plan", 0.25], ["getWeather", 0.5]])).toEqual([step("plan", 0.25), step("getWeather", 0.5), run]);
  });

  it("2. Example 2: one step", async () => {
    expect(await spansOf([["answer", 1]])).toEqual([step("answer", 1), run]);
  });

  it("3. Example 3: one step after the other", async () => {
    expect(await spansOf([["search", 0.5, 20], ["answer", 0.25]])).toEqual([step("search", 0.5), step("answer", 0.25), run]);
  });
});
