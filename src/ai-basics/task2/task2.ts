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

const TOKENS_PER_PRICE = 1_000_000; // prices are for 1 million tokens

export function costByModel(calls: ModelCall[], prices: Record<string, Price>): Record<string, number> {
  const costs: Record<string, number> = {};

  for (const call of calls) {
    const price = prices[call.model]!; // every model has a price
    const inputCost = (call.inputTokens / TOKENS_PER_PRICE) * price.input;
    const outputCost = (call.outputTokens / TOKENS_PER_PRICE) * price.output;
    costs[call.model] = (costs[call.model] ?? 0) + inputCost + outputCost;
  }

  return costs;
}
