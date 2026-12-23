import { describe, expect, it } from "vitest";
import { runLimited } from "../../src/ai-basics/task26/task26";

// Tests 1-5 are the examples in task26.md, with the same data. Every test checks only what runLimited returns or throws.
// npm run test:basics:26 1 runs only test 1; npm run try:basics:26 1 runs the same call without the tests.

/** Each job waits `ms`, then returns its name and how many jobs were running when it started. */
function makeJobs(list: Array<[name: string, ms: number]>) {
  let running = 0;
  return list.map(([name, ms]) => {
    const job = async () => {
      running++;
      const result = `${name} (${running} running)`;
      await new Promise((resolve) => setTimeout(resolve, ms));
      running--;
      return result;
    };
    Object.defineProperty(job, "name", { value: `job ${name}, takes ${ms} ms` });
    return job;
  });
}

describe("BASIC-026", () => {
  it("1. Example 1: a 100 ms, b/c/d 20 ms, limit = 2", async () => {
    expect(await runLimited(makeJobs([["a", 100], ["b", 20], ["c", 20], ["d", 20]]), 2)).toEqual([
      "a (1 running)",
      "b (2 running)",
      "c (2 running)",
      "d (2 running)",
    ]);
  });

  it("2. Example 2: x 60 ms, y 40 ms, z 20 ms, limit = 3", async () => {
    expect(await runLimited(makeJobs([["x", 60], ["y", 40], ["z", 20]]), 3)).toEqual([
      "x (1 running)",
      "y (2 running)",
      "z (3 running)",
    ]);
  });

  it("3. Example 3: p/q/r 10 ms, limit = 1", async () => {
    expect(await runLimited(makeJobs([["p", 10], ["q", 10], ["r", 10]]), 1)).toEqual([
      "p (1 running)",
      "q (1 running)",
      "r (1 running)",
    ]);
  });

  it("4. Example 4: no jobs, limit = 2 → []", async () => {
    expect(await runLimited([], 2)).toEqual([]);
  });

  it("5. Example 5: ok 10 ms, fail throws, limit = 2 → throws Error(\"429 Too Many Requests\")", async () => {
    const fail = async (): Promise<string> => {
      throw new Error("429 Too Many Requests");
    };
    await expect(runLimited([...makeJobs([["ok", 10]]), fail], 2)).rejects.toThrow(new Error("429 Too Many Requests"));
  });
});
