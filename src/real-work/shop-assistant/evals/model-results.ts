// The eval of the ticket classifier, run on 200 tickets with every model we could use (2026-12-15).
// The prices are made up for the exercise: always look up the provider's price list.
export interface ModelResult {
  model: string;
  /** Share of the 200 tickets in the right category, 0 to 1. */
  accuracy: number;
  /** 95% of the answers came faster than this. */
  p95Ms: number;
  /** US dollars for 1000 tickets. */
  costPer1k: number;
}

export const MODEL_RESULTS: ModelResult[] = [
  { model: "claude-haiku-5-5", accuracy: 0.88, p95Ms: 300, costPer1k: 0.03 },
  { model: "claude-haiku-5-5 + prompt v2", accuracy: 0.91, p95Ms: 320, costPer1k: 0.03 },
  { model: "claude-haiku-4-5", accuracy: 0.9, p95Ms: 600, costPer1k: 0.33 },
  { model: "claude-sonnet-5-5", accuracy: 0.95, p95Ms: 900, costPer1k: 0.65 },
  { model: "claude-opus-5-5", accuracy: 0.97, p95Ms: 2600, costPer1k: 1.3 },
];
