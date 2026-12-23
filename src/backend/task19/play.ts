// Plays the calls of an example on a new queue and returns what every call returned (used by try.ts and the tests).
// You don't change this file.
import { createQueue, type Job, type JobHandler } from "./task19";

export type Call = ["enqueue", string, string] | ["get", string] | ["runNext"] | ["runAll"];

/** `get` with "A" means the id of the job whose payload is "A". A job is copied at the moment it is returned. */
export async function play(handler: JobHandler, options: { maxAttempts?: number }, calls: Call[]): Promise<unknown[]> {
  const queue = createQueue(handler, options);
  const ids = new Map<string, string>();
  const out: unknown[] = [];
  for (const call of calls) {
    if (call[0] === "enqueue") {
      const job = queue.enqueue(call[1], call[2]);
      ids.set(call[2], job.id);
      out.push(structuredClone(job));
    } else if (call[0] === "get") out.push(structuredClone(queue.get(ids.get(call[1]) ?? call[1])));
    else if (call[0] === "runNext") out.push(await queue.runNext());
    else out.push(await queue.runAll());
  }
  return out;
}

/** Example 1: throws the first time it gets job A. */
export function failsOnceForA(): JobHandler {
  let failed = false;
  return async (job: Job) => {
    if (job.payload === "A" && !failed) {
      failed = true;
      throw new Error("temporary failure");
    }
  };
}

/** Example 4: works only when the job's status is "running" while it runs. */
export async function checksRunning(job: Job): Promise<void> {
  if (job.status !== "running") throw new Error(`status was ${job.status}`);
}
