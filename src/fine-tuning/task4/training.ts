// HELPERS of task4: ready, don't change them. The fake training of the examples.
import { waitForModel } from "./task4";

export interface Job {
  status: "running" | "done" | "failed";
  /** The name of the new model; "" until the training is done. */
  model: string;
}

/** jobs[N] is what getJob gives after N waits. A wrong call throws an error that says what was wrong. */
export function makeTraining(jobs: Job[]): { getJob: () => Promise<Job>; wait: () => Promise<void> } {
  let waits = 0;
  let asked = -1;
  async function getJob(): Promise<Job> {
    if (asked === waits) throw new Error(`getJob was called 2 times without a wait between them (after ${waits} waits)`);
    asked = waits;
    const job = jobs[waits];
    if (!job) throw new Error(`getJob was called after ${waits} waits: too late`);
    return { ...job };
  }
  async function wait(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 1));
    waits++;
  }
  return { getJob, wait };
}

/** One example: calls your waitForModel with this training. */
export async function waitWith(jobs: Job[]): Promise<string> {
  const { getJob, wait } = makeTraining(jobs);
  return waitForModel(getJob, wait);
}
