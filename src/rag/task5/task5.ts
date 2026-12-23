/**
 * RAG-005: Check the Quotes
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:rag:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Quote {
  source: number;
  text: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// sources[quote.source - 1] is the source of a quote (source 1 is sources[0]). text.includes(part) says if part is in text.
// ============================================================================

export function wrongQuotes(quotes: Quote[], sources: string[]): string[] {
  throw new Error("Not implemented: wrongQuotes");
}
