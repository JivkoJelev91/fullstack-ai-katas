import { describe, expect, it } from "vitest";
import { alwaysFails, planTable, returns, throws } from "../../src/agents/task3/plans";
import { runPlan } from "../../src/agents/task3/task3";

// Tests 1-5 are the examples in task3.md, with the same data. Every test checks only what runPlan returns or throws.
// npm run test:agents:3 1 runs only test 1; npm run try:agents:3 1 runs the same call without the tests.

describe("AGENT-003", () => {
  it("1. Example 1: plan 1 fails with no email, the new plan works", async () => {
    const makePlan = planTable([
      [null, [returns("found Ann"), throws("no email")]],
      ["no email", [returns("called Ann")]],
    ]);
    expect(await runPlan(makePlan)).toEqual(["found Ann", "called Ann"]);
  });

  it("2. Example 2: every plan fails → throws the error of plan 3", async () => {
    await expect(runPlan(alwaysFails())).rejects.toThrow("no email (plan 3)");
  });

  it("3. Example 3: nothing fails", async () => {
    expect(await runPlan(planTable([[null, [returns("a"), returns("b"), returns("c")]]]))).toEqual(["a", "b", "c"]);
  });

  it("4. Example 4: the second new plan works", async () => {
    const makePlan = planTable([
      [null, [returns("a"), throws("x")]],
      ["x", [returns("b"), throws("y")]],
      ["y", [returns("c")]],
    ]);
    expect(await runPlan(makePlan)).toEqual(["a", "b", "c"]);
  });

  it("5. Example 5: the step after the failed one never runs", async () => {
    const makePlan = planTable([
      [null, [throws("no email"), returns("later")]],
      ["no email", [returns("ok")]],
    ]);
    expect(await runPlan(makePlan)).toEqual(["ok"]);
  });
});
