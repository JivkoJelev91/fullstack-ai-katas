import { describe, expect, it } from "vitest";
import { checksRunning, failsOnceForA, play } from "../../src/backend/task19/play";

// Tests 1-4 are the examples in task19.md, with the same data. Every test checks only what the calls returned, in order.
// play() makes a new queue, makes the calls and collects what each call returned (src/backend/task19/play.ts).
// npm run test:backend:19 1 runs only test 1; npm run try:backend:19 1 runs the same calls without the tests.

const job = (type: string, payload: string, status: string, attempts: number, error: string | null) => ({ id: expect.any(String), type, payload, status, attempts, error });

describe("BACKEND-019", () => {
  it("1. Example 1: A fails once, B works; enqueue A, enqueue B, runNext, get A, runNext, get A, runAll, get A", async () => {
    expect(await play(failsOnceForA(), { maxAttempts: 3 }, [["enqueue", "ingest", "A"], ["enqueue", "ingest", "B"], ["runNext"], ["get", "A"], ["runNext"], ["get", "A"], ["runAll"], ["get", "A"]])).toEqual([
      job("ingest", "A", "queued", 0, null),
      job("ingest", "B", "queued", 0, null),
      true,
      job("ingest", "A", "queued", 1, "temporary failure"),
      true,
      job("ingest", "A", "queued", 1, "temporary failure"),
      1,
      job("ingest", "A", "succeeded", 2, null),
    ]);
  });

  it("2. Example 2: always throws, maxAttempts = 3; enqueue A, runAll, get A", async () => {
    const broken = async () => {
      throw new Error("always broken");
    };
    expect(await play(broken, { maxAttempts: 3 }, [["enqueue", "email", "A"], ["runAll"], ["get", "A"]])).toEqual([
      job("email", "A", "queued", 0, null),
      3,
      job("email", "A", "failed", 3, "always broken"),
    ]);
  });

  it("3. Example 3: always works, no maxAttempts; enqueue A, runNext, runNext, get nope", async () => {
    expect(await play(async () => {}, {}, [["enqueue", "ingest", "A"], ["runNext"], ["runNext"], ["get", "nope"]])).toEqual([
      job("ingest", "A", "queued", 0, null),
      true,
      false,
      undefined,
    ]);
  });

  it("4. Example 4: works only while the status is running; enqueue A, runNext, get A", async () => {
    expect(await play(checksRunning, { maxAttempts: 1 }, [["enqueue", "ingest", "A"], ["runNext"], ["get", "A"]])).toEqual([
      job("ingest", "A", "queued", 0, null),
      true,
      job("ingest", "A", "succeeded", 1, null),
    ]);
  });
});
