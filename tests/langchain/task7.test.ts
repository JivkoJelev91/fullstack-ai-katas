import { describe, expect, it } from "vitest";
import { runWithPerson } from "../../src/langchain/task7/person";

// Tests 1-3 are the examples in task7.md, with the same data. Every test checks only what approve returned.
// npm run test:langchain:7 1 runs only test 1; npm run try:langchain:7 1 runs the same call without the tests.

describe("LC-007", () => {
  it("1. Example 1: Pay 120? yes → paid", async () => {
    expect(await runWithPerson(120, "yes")).toEqual({ result: "paid" });
  }, 20_000);

  it("2. Example 2: Pay 45? no → rejected", async () => {
    expect(await runWithPerson(45, "no")).toEqual({ result: "rejected" });
  }, 20_000);

  it("3. Example 3: Pay 300? maybe later → rejected", async () => {
    expect(await runWithPerson(300, "maybe later")).toEqual({ result: "rejected" });
  }, 20_000);
});
