import { describe, expect, it } from "vitest";
import { spansOf } from "../../src/ai-production/task7/trace";

// Tests 1-4 are the examples in task7.md, with the same data. Every test checks only what traceRun gave with your inSpan, and the spans.
// npm run test:aiops:7 1 runs only test 1; npm run try:aiops:7 1 runs the same call without the tests.

const step = (name: string, error: boolean) => ({ name, parent: "agent.run", error });
const run = (error: boolean) => ({ name: "agent.run", parent: null, error });

describe("AIOPS-007", () => {
  it("1. Example 1: every step works", async () => {
    expect(await spansOf([["plan", 0.25], ["getWeather", 0.5]])).toEqual({
      total: 0.75,
      error: null,
      spans: [step("plan", false), step("getWeather", false), run(false)],
    });
  });

  it("2. Example 2: the second step fails", async () => {
    expect(await spansOf([["plan", 0.25], ["getWeather", new Error("timeout")], ["answer", 1]])).toEqual({
      total: null,
      error: "timeout",
      spans: [step("plan", false), step("getWeather", true), run(true)],
    });
  });

  it("3. Example 3: the first step fails", async () => {
    expect(await spansOf([["plan", new Error("no key")], ["answer", 1]])).toEqual({
      total: null,
      error: "no key",
      spans: [step("plan", true), run(true)],
    });
  });

  it("4. Example 4: one step works", async () => {
    expect(await spansOf([["answer", 1]])).toEqual({
      total: 1,
      error: null,
      spans: [step("answer", false), run(false)],
    });
  });
});
