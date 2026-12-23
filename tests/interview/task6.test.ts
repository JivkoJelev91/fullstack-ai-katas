import { describe, expect, it } from "vitest";
import { runJobs } from "../../src/interview/task6/jobs";

// Tests 1-3 are the examples in task6.md, with the same data. Every test checks only what runAll returns.
// npm run test:interview:6 1 runs only test 1; npm run try:interview:6 1 runs the same call without the tests.

describe("INT-006", () => {
  it("1. Example 1: a 120 ms, b/c/d 30 ms, limit = 2", async () => {
    expect(await runJobs([["a", 120], ["b", 30], ["c", 30], ["d", 30]], 2)).toEqual(["a (running: a)", "b (running: a, b)", "c (running: a, c)", "d (running: a, d)"]);
  });

  it("2. Example 2: x/y/z 20 ms, limit = 1", async () => {
    expect(await runJobs([["x", 20], ["y", 20], ["z", 20]], 1)).toEqual(["x (running: x)", "y (running: y)", "z (running: z)"]);
  });

  it("3. Example 3: p 90 ms, q 60 ms, r 30 ms, limit = 10", async () => {
    expect(await runJobs([["p", 90], ["q", 60], ["r", 30]], 10)).toEqual(["p (running: p)", "q (running: p, q)", "r (running: p, q, r)"]);
  });
});
