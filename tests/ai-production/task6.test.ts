import { describe, expect, it } from "vitest";
import { spansOf } from "../../src/ai-production/task6/trace";

// Tests 1-5 are the examples in task6.md, with the same data. Every test checks only what traceRun returned or threw, and the spans it ended.
// npm run test:aiops:6 1 runs only test 1; npm run try:aiops:6 1 runs the same steps without the tests.

const child = (name: string, attributes: Record<string, unknown>, error = false) => ({ name, parent: "agent.run", attributes, error });
const root = (attributes: Record<string, unknown>, error = false) => ({ name: "agent.run", parent: null, attributes, error });

describe("AIOPS-006", () => {
  it("1. Example 1: plan and getWeather", async () => {
    expect(await spansOf([["plan", "model", 0.25], ["getWeather", "tool", 0.5]])).toEqual({
      returned: 0.75,
      ran: ["plan", "getWeather"],
      spans: [child("plan", { "step.kind": "model", "cost.usd": 0.25 }), child("getWeather", { "step.kind": "tool", "cost.usd": 0.5 }), root({ "cost.usd": 0.75 })],
    });
  });

  it("2. Example 2: getWeather throws", async () => {
    expect(await spansOf([["plan", "model", 0.25], ["getWeather", "tool", new Error("timeout")], ["answer", "model", 1]])).toEqual({
      threw: "timeout",
      ran: ["plan", "getWeather"],
      spans: [child("plan", { "step.kind": "model", "cost.usd": 0.25 }), child("getWeather", { "step.kind": "tool" }, true), root({}, true)],
    });
  });

  it("3. Example 3: one step", async () => {
    expect(await spansOf([["answer", "model", 1]])).toEqual({
      returned: 1,
      ran: ["answer"],
      spans: [child("answer", { "step.kind": "model", "cost.usd": 1 }), root({ "cost.usd": 1 })],
    });
  });

  it("4. Example 4: one step after the other", async () => {
    expect(await spansOf([["search", "tool", 0.5, 20], ["answer", "model", 0.25]])).toEqual({
      returned: 0.75,
      ran: ["search", "answer"],
      spans: [child("search", { "step.kind": "tool", "cost.usd": 0.5 }), child("answer", { "step.kind": "model", "cost.usd": 0.25 }), root({ "cost.usd": 0.75 })],
    });
  });

  it("5. Example 5: the first step throws", async () => {
    expect(await spansOf([["plan", "model", new Error("no key")], ["answer", "model", 1]])).toEqual({
      threw: "no key",
      ran: ["plan"],
      spans: [child("plan", { "step.kind": "model" }, true), root({}, true)],
    });
  });
});
