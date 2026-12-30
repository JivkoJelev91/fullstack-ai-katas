import { describe, expect, it } from "vitest";
import { alwaysFails, failsOnceForA, play, works } from "../../src/backend/task38/play";

// Tests 1-5 are the examples in task38.md, with the same data. Every test checks only what the calls returned, in order.
// play() makes a new queue, makes the calls and collects what each call returned (src/backend/task38/play.ts).
// npm run test:backend:38 1 runs only test 1; npm run try:backend:38 1 runs the same calls without the tests.

const job = (payload: string, status: string, attempts: number, error: string | null) => ({ id: expect.any(String), type: "email", payload, status, attempts, error });

describe("BACKEND-038", () => {
  it("1. Example 1: the first try fails, the second works", async () => {
    expect(await play(failsOnceForA(), 3, [["enqueue", "email", "A"], ["runNext"], ["get", "A"], ["runNext"], ["get", "A"]])).toEqual([
      job("A", "queued", 0, null),
      true,
      job("A", "queued", 1, "server is down"),
      true,
      job("A", "succeeded", 2, null),
    ]);
  });

  it("2. Example 2: it always fails, 3 tries", async () => {
    expect(await play(alwaysFails, 3, [["enqueue", "email", "A"], ["runAll"], ["get", "A"]])).toEqual([
      job("A", "queued", 0, null),
      3,
      job("A", "failed", 3, "no such address"),
    ]);
  });

  it("3. Example 3: the failed job goes after B", async () => {
    expect(await play(failsOnceForA(), 3, [["enqueue", "email", "A"], ["enqueue", "email", "B"], ["runNext"], ["runNext"], ["get", "A"], ["get", "B"]])).toEqual([
      job("A", "queued", 0, null),
      job("B", "queued", 0, null),
      true,
      true,
      job("A", "queued", 1, "server is down"),
      job("B", "succeeded", 1, null),
    ]);
  });

  it("4. Example 4: only one try is allowed", async () => {
    expect(await play(alwaysFails, 1, [["enqueue", "email", "A"], ["runNext"], ["runNext"], ["get", "A"]])).toEqual([
      job("A", "queued", 0, null),
      true,
      false,
      job("A", "failed", 1, "no such address"),
    ]);
  });

  it("5. Example 5: it works at once", async () => {
    expect(await play(works, 3, [["enqueue", "email", "A"], ["runAll"], ["get", "A"]])).toEqual([
      job("A", "queued", 0, null),
      1,
      job("A", "succeeded", 1, null),
    ]);
  });
});
