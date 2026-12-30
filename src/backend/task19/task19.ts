/**
 * BACKEND-019: Background Job Queue
 * Specification: ./task19.md (in this folder)
 * Run the tests: npm run test:backend:19
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { randomUUID } from "node:crypto";

export interface Job {
  id: string;
  type: string;
  payload: unknown;
  status: "queued" | "running" | "succeeded";
}

export type JobHandler = (job: Job) => Promise<void>;

export function createQueue(handler: JobHandler) {
  const jobs = new Map<string, Job>(); // all jobs by id
  const waiting: string[] = []; // the ids of the jobs that wait, the oldest first

  return {
    // Ready: the job with this id.
    get(id: string): Job | undefined {
      return jobs.get(id);
    },

    // ============================================================================
    // YOUR CODE: only inside enqueue and runNext.
    // jobs.set(id, job) saves a job. randomUUID() gives a new id.
    // ============================================================================

    enqueue(type: string, payload: unknown): Job {
      throw new Error("Not implemented: enqueue");
    },

    async runNext(): Promise<boolean> {
      throw new Error("Not implemented: runNext");
    },
  };
}
