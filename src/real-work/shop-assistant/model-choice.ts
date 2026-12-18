import type { ModelResult } from "./evals/model-results";

export interface Needs {
  /** The smallest accuracy we accept, 0 to 1. */
  minAccuracy: number;
  /** The slowest p95 we accept, in ms. */
  maxP95Ms: number;
}

/** WORK-007: the model for the ticket classifier. */
export function pickModel(results: ModelResult[], needs: Needs): ModelResult | null {
  throw new Error("Not implemented: pickModel");
}
