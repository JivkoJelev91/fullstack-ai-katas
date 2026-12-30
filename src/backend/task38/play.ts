// Plays the calls of an example on a new queue and returns what every call returned (used by try.ts and the tests).
// You don't change this file.
import { createQueue, type JobHandler } from "./task38";

export type Call = ["enqueue", string, string] | ["get", string] | ["runNext"] | ["runAll"];

/** `get` with "A" means the id of the job whose payload is "A". A job is copied at the moment it is returned. */
export async function play(handler: JobHandler, maxAttempts: number, calls: Call[]): Promise<unknown[]> {
  const queue = createQueue(handler, maxAttempts);
  const ids = new Map<string, string>();
  const out: unknown[] = [];
  for (const call of calls) {
    if (call[0] === "enqueue") {
      const job = queue.enqueue(call[1], call[2]);
      ids.set(call[2], job.id);
      out.push(structuredClone(job));
    } else if (call[0] === "get") out.push(structuredClone(queue.get(ids.get(call[1]) ?? call[1])));
    else if (call[0] === "runNext") out.push(await queue.runNext());
    else {
      let runs = 0;
      while (await queue.runNext()) if (++runs > 20) throw new Error("A job is tried again and again: runNext gave true more than 20 times");
      out.push(runs);
    }
  }
  return out;
}

/** Throws the first time it gets job A, then works. */
export function failsOnceForA(): JobHandler {
  let failed = false;
  return async (job) => {
    if (job.payload === "A" && !failed) {
      failed = true;
      throw new Error("server is down");
    }
  };
}

/** Throws every time. */
export const alwaysFails: JobHandler = async () => {
  throw new Error("no such address");
};

/** Works every time. */
export const works: JobHandler = async () => {};
