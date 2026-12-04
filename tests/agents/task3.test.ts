import { describe, expect, it, vi } from "vitest";
import { runPlan, type Step } from "../../src/agents/task3/task3";

const works = (result: string): Step => async () => result;
const fails: Step = async () => {
  throw new Error("no email");
};

describe("AGENT-003", () => {
  it("makes a new plan after a problem and keeps the results", async () => {
    const makePlan = vi.fn(async (problem: string | null) => (problem === null ? [works("found Ann"), fails] : [works("called Ann")]));
    expect(await runPlan(makePlan)).toEqual(["found Ann", "called Ann"]);
    expect(makePlan.mock.calls, "the calls of makePlan").toEqual([[null], ["no email"]]);
  });

  it("gives up after 2 new plans", async () => {
    const makePlan = vi.fn(async (_problem: string | null) => [fails]);
    await expect(runPlan(makePlan)).rejects.toThrow("no email");
    expect(makePlan).toHaveBeenCalledTimes(3);
  });

  it("returns the results when nothing fails", async () => {
    const makePlan = vi.fn(async (_problem: string | null) => [works("a"), works("b"), works("c")]);
    expect(await runPlan(makePlan)).toEqual(["a", "b", "c"]);
    expect(makePlan).toHaveBeenCalledTimes(1);
  });

  it("returns [] for an empty plan", async () => {
    expect(await runPlan(async () => [])).toEqual([]);
  });

  it("can succeed with the second new plan", async () => {
    const plans = [[works("a"), fails], [works("b"), fails], [works("c")]];
    expect(await runPlan(async () => plans.shift()!)).toEqual(["a", "b", "c"]);
  });

  it("doesn't run the steps after a failed one", async () => {
    const later = vi.fn(works("later"));
    const plans = [[fails, later], [works("ok")]];
    expect(await runPlan(async () => plans.shift()!)).toEqual(["ok"]);
    expect(later).not.toHaveBeenCalled();
  });
});
