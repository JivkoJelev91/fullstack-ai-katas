/**
 * BASIC-028: Cost and Speed in the Report
 * Specification: ./task28.md (in this folder)
 * Run the tests: npm run test:basics:28
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Run {
  passed: boolean;
  inputTokens: number;
  outputTokens: number;
  ms: number;
}

/** US dollars per 1 million tokens. */
export interface Price {
  input: number;
  output: number;
}

export interface Report {
  passed: number;
  total: number;
  cost: number;
  averageMs: number;
}

const TOKENS_PER_PRICE = 1_000_000; // prices are for 1 million tokens

// ============================================================================
// YOUR CODE: only inside this function.
// ============================================================================

export function report(runs: Run[], price: Price): Report {
  throw new Error("Not implemented: report");
}
