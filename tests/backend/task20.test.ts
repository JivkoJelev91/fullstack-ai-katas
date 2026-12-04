import { describe, expect, it } from "vitest";
import { continueRun, type Run, type Step } from "../../src/backend/task20/task20";

const step = (result: string, risky = false): Step => ({ risky, execute: async () => result });
const newRun = (): Run => ({ next: 0, results: [], status: "new" });

describe("BACKEND-020", () => {
  it("waits before the risky step, then continues", async () => {
    const steps = [step("found"), step("sent", true), step("logged")];
    const run = await continueRun(steps, newRun(), false);
    expect(run).toEqual({ next: 1, results: ["found"], status: "waiting" });
    expect(await continueRun(steps, run, true)).toEqual({ next: 3, results: ["found", "sent", "logged"], status: "done" });
  });

  it("one approval is only for one risky step", async () => {
    const run = await continueRun([step("sent", true), step("paid", true)], newRun(), true);
    expect(run).toEqual({ next: 1, results: ["sent"], status: "waiting" });
  });

  it("finishes when nothing is risky", async () => {
    expect(await continueRun([step("a"), step("b")], newRun(), false)).toEqual({ next: 2, results: ["a", "b"], status: "done" });
  });

  it("is done when there are no steps", async () => {
    expect(await continueRun([], newRun(), false)).toEqual({ next: 0, results: [], status: "done" });
  });

  it("waits at once when the first step is risky", async () => {
    expect(await continueRun([step("paid", true)], newRun(), false)).toEqual({ next: 0, results: [], status: "waiting" });
  });

  it("never runs a risky step without approval", async () => {
    let paid = 0;
    const steps: Step[] = [{ risky: true, execute: async () => "paid " + ++paid }];
    const run = await continueRun(steps, newRun(), false);
    await continueRun(steps, run, false);
    expect(paid, "still waiting").toBe(0);
    await continueRun(steps, run, true);
    expect(paid, "after the approval").toBe(1);
  });

  it("keeps the approval for a later risky step", async () => {
    expect(await continueRun([step("found"), step("sent", true)], newRun(), true)).toEqual({ next: 2, results: ["found", "sent"], status: "done" });
  });
});
