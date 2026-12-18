import { describe, expect, it } from "vitest";
import { runLimited } from "../../src/ai-basics/task26/task26";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Jobs that take the given times and remember how many ran at once and in which order they started. */
function jobs(times: number[], names = times.map((_, index) => `result ${index}`)) {
  const state = { running: 0, most: 0, started: [] as number[] };
  const list = times.map((ms, index) => async () => {
    state.started.push(index);
    state.running++;
    state.most = Math.max(state.most, state.running);
    await wait(ms);
    state.running--;
    return names[index]!;
  });
  return { list, state };
}

describe("BASIC-026", () => {
  it("runs at most 2 at once and keeps the order", async () => {
    const { list, state } = jobs([30, 10, 10, 10], ["a", "b", "c", "d"]);
    const results = await runLimited(list, 2);
    expect(results).toEqual(["a", "b", "c", "d"]);
    expect(state.most, "most jobs at the same time").toBe(2);
  });

  it("starts the next job as soon as one is done", async () => {
    const { list, state } = jobs([60, 10, 10, 10]);
    const run = runLimited(list, 2);
    await wait(45);
    expect(state.started, "jobs started after 45 ms").toEqual([0, 1, 2, 3]);
    await run;
  });

  it.each([
    [1, [5, 5, 5]],
    [3, [10, 5, 5, 5, 5, 5]],
    [10, [5, 5, 5]],
  ])("limit %d", async (limit, times) => {
    const { list, state } = jobs(times);
    const results = await runLimited(list, limit);
    expect(results).toEqual(times.map((_, index) => `result ${index}`));
    expect(state.most).toBe(Math.min(limit, times.length));
  });

  it("returns the results in the order of the jobs, not the order they finished", async () => {
    const { list } = jobs([30, 20, 10]);
    expect(await runLimited(list, 3)).toEqual(["result 0", "result 1", "result 2"]);
  });

  it("returns [] without jobs", async () => {
    expect(await runLimited([], 2)).toEqual([]);
  });

  it("rejects when a job throws", async () => {
    const failing = async () => {
      throw new Error("429 Too Many Requests");
    };
    await expect(runLimited([async () => "ok", failing], 2)).rejects.toThrow("429 Too Many Requests");
  });

  it("runs every job exactly once", async () => {
    const { list, state } = jobs([5, 5, 5, 5, 5]);
    await runLimited(list, 2);
    expect([...state.started].sort()).toEqual([0, 1, 2, 3, 4]);
  });
});
