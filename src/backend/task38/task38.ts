/**
 * BACKEND-038: Try a Failed Job Again
 * Specification: ./task38.md (in this folder)
 * Run the tests: npm run test:backend:38
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { randomUUID } from "node:crypto";

export interface Job {
  id: string;
  type: string;
  payload: unknown;
  status: "queued" | "running" | "succeeded" | "failed";
  /** How many times the handler was started for this job. */
  attempts: number;
  /** The message of the last error, or null. */
  error: string | null;
}

export type JobHandler = (job: Job) => Promise<void>;

export function createQueue(handler: JobHandler, maxAttempts: number) {
  const jobs = new Map<string, Job>(); // all jobs by id
  const waiting: string[] = []; // the ids of the jobs that wait, the oldest first

  return {
    // Ready, like in BACKEND-019.
    get(id: string): Job | undefined {
      return jobs.get(id);
    },

    // Ready, like in BACKEND-019.
    enqueue(type: string, payload: unknown): Job {
      const job: Job = { id: randomUUID(), type, payload, status: "queued", attempts: 0, error: null };
      jobs.set(job.id, job);
      waiting.push(job.id);
      return job;
    },

    async runNext(): Promise<boolean> {
      const id = waiting.shift();
      if (!id) return false;
      const job = jobs.get(id)!;
      job.status = "running";
      job.attempts++;

      // ============================================================================
      // YOUR CODE: here, in place of the throw. Everything else is ready.
      // await handler(job) does the work, or throws. The message of an error: (error as Error).message
      // ============================================================================
      throw new Error("Not implemented: runNext");

      return true;
    },
  };
}
