import { describe, expect, it } from "vitest";
import { play, savesStatus } from "../../src/backend/task19/play";

// Tests 1-4 are the examples in task19.md, with the same data. Every test checks only what the calls returned, in order.
// play() makes a new queue, makes the calls and collects what each call returned (src/backend/task19/play.ts).
// npm run test:backend:19 1 runs only test 1; npm run try:backend:19 1 runs the same calls without the tests.

const job = (type: string, payload: string, status: string) => ({ id: expect.any(String), type, payload, status });

describe("BACKEND-019", () => {
  it("1. Example 1: one job waits, then runs", async () => {
    expect(await play([["enqueue", "email", "A"], ["get", "A"], ["runNext"], ["get", "A"]])).toEqual([
      job("email", "A", "queued"),
      job("email", "A", "queued"),
      true,
      job("email", "A", "succeeded"),
    ]);
  });

  it("2. Example 2: two jobs, the oldest runs first", async () => {
    expect(await play([["enqueue", "email", "A"], ["enqueue", "report", "B"], ["runNext"], ["get", "A"], ["get", "B"]])).toEqual([
      job("email", "A", "queued"),
      job("report", "B", "queued"),
      true,
      job("email", "A", "succeeded"),
      job("report", "B", "queued"),
    ]);
  });

  it("3. Example 3: nothing is waiting any more", async () => {
    expect(await play([["enqueue", "email", "A"], ["runNext"], ["runNext"]])).toEqual([job("email", "A", "queued"), true, false]);
  });

  it("4. Example 4: the status is running while the handler works", async () => {
    expect(await play([["enqueue", "email", "A"], ["runNext"], ["get", "A"]], savesStatus)).toEqual([
      job("email", "A", "queued"),
      true,
      job("email", "it was running", "succeeded"),
    ]);
  });
});
