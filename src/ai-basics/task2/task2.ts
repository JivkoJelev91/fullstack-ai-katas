/**
 * BASIC-002: Cost by Model
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:basics:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface ModelCall {
  model: string;
  inputTokens: number;
  outputTokens: number;
}

/** US dollars per 1 million tokens. */
export interface Price {
  input: number;
  output: number;
}

export function costByModel(calls: ModelCall[], prices: Record<string, Price>): Record<string, number> {
  throw new Error("Not implemented: costByModel");
}
