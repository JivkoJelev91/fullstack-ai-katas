import { describe, expect, it } from "vitest";
import { continueRun, type Run, type Step } from "../../src/backend/task20/task20";

// Tests 1-6 are the examples in task20.md, with the same data. Every test checks only what continueRun returns.
// npm run test:backend:20 1 runs only test 1; npm run try:backend:20 1 runs the same call without the tests.

/** A step: execute() gives `result`. Its name shows in the log, like "email (risky) → sent". */
const step = (name: string, result: string, risky = false): Step => {
  const execute = async () => result;
  Object.defineProperty(execute, "name", { value: `${name}${risky ? " (risky)" : ""} → "${result}"` });
  return { risky, execute };
};
const newRun = (): Run => ({ next: 0, results: [], status: "new" });
const example1 = () => [step("search", "found"), step("email", "sent", true), step("log", "logged")];

describe("BACKEND-020", () => {
  it("1. Example 1: search, email (risky), log; not approved", async () => {
    expect(await continueRun(example1(), newRun(), false)).toEqual({ next: 1, results: ["found"], status: "waiting" });
  });

  it("2. Example 2: the same steps, waiting at email; approved", async () => {
    expect(await continueRun(example1(), { next: 1, results: ["found"], status: "waiting" }, true)).toEqual({
      next: 3,
      results: ["found", "sent", "logged"],
      status: "done",
    });
  });

  it("3. Example 3: email (risky), pay (risky); approved", async () => {
    expect(await continueRun([step("email", "sent", true), step("pay", "paid", true)], newRun(), true)).toEqual({ next: 1, results: ["sent"], status: "waiting" });
  });

  it("4. Example 4: search, email (risky); approved", async () => {
    expect(await continueRun([step("search", "found"), step("email", "sent", true)], newRun(), true)).toEqual({ next: 2, results: ["found", "sent"], status: "done" });
  });

  it("5. Example 5: pay (risky); not approved", async () => {
    expect(await continueRun([step("pay", "paid", true)], newRun(), false)).toEqual({ next: 0, results: [], status: "waiting" });
  });

  it("6. Example 6: search, log; not approved", async () => {
    expect(await continueRun([step("search", "found"), step("log", "logged")], newRun(), false)).toEqual({ next: 2, results: ["found", "logged"], status: "done" });
  });
});
