import { describe, expect, it } from "vitest";
import { runAll } from "../../src/interview/task6/task6";

/** Jobs that write down when they start and end. */
function makeJobs(times: number[]) {
  const log: string[] = [];
  const jobs = times.map((ms, index) => async () => {
    const name = "abcdef"[index]!;
    log.push(`start ${name}`);
    await new Promise((resolve) => setTimeout(resolve, ms));
    log.push(`end ${name}`);
    return name;
  });
  return { jobs, log };
}

describe("INT-006", () => {
  it("returns the results in the order of the jobs", async () => {
    expect(await runAll(makeJobs([60, 10, 10]).jobs, 2)).toEqual(["a", "b", "c"]);
  });

  it("never runs more than the limit", async () => {
    const { jobs, log } = makeJobs([20, 20, 20, 20, 20]);
    await runAll(jobs, 2);
    let running = 0;
    let most = 0;
    for (const line of log) {
      running += line.startsWith("start") ? 1 : -1;
      most = Math.max(most, running);
    }
    expect(most).toBe(2);
  });

  it("starts the next job as soon as one ends", async () => {
    const { jobs, log } = makeJobs([120, 10, 10]);
    await runAll(jobs, 2);
    expect(log).toEqual(["start a", "start b", "end b", "start c", "end c", "end a"]);
  });

  it("works with no jobs", async () => {
    expect(await runAll([], 2)).toEqual([]);
  });

  it("runs one by one when the limit is 1", async () => {
    const { jobs, log } = makeJobs([10, 5, 5]);
    expect(await runAll(jobs, 1)).toEqual(["a", "b", "c"]);
    expect(log).toEqual(["start a", "end a", "start b", "end b", "start c", "end c"]);
  });

  it("works when the limit is bigger than the number of jobs", async () => {
    expect(await runAll(makeJobs([10, 5]).jobs, 10)).toEqual(["a", "b"]);
  });

  it("runs every job once", async () => {
    const { jobs, log } = makeJobs([5, 5, 5, 5, 5, 5]);
    await runAll(jobs, 3);
    expect(log.filter((line) => line.startsWith("start")).sort()).toEqual(["a", "b", "c", "d", "e", "f"].map((name) => "start " + name));
  });
});
