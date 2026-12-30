// Plays the calls of an example on a new queue and returns what every call returned (used by try.ts and the tests).
// You don't change this file.
import { createQueue, type Job, type JobHandler } from "./task19";

export type Call = ["enqueue", string, string] | ["get", string] | ["runNext"];

/** The handler of Examples 1-3: the work is done at once. */
const works: JobHandler = async () => {};

/** Example 4: saves the status that the job has while it runs. */
export async function savesStatus(job: Job): Promise<void> {
  job.payload = `it was ${job.status}`;
}

/** `get` with "A" means the id of the job whose payload is "A". A job is copied at the moment it is returned. */
export async function play(calls: Call[], handler: JobHandler = works): Promise<unknown[]> {
  const queue = createQueue(handler);
  const ids = new Map<string, string>();
  const out: unknown[] = [];
  for (const call of calls) {
    if (call[0] === "enqueue") {
      const job = queue.enqueue(call[1], call[2]);
      ids.set(call[2], job.id);
      out.push(structuredClone(job));
    } else if (call[0] === "get") out.push(structuredClone(queue.get(ids.get(call[1]) ?? call[1])));
    else out.push(await queue.runNext());
  }
  return out;
}
