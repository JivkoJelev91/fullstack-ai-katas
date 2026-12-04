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

export function wrongQuotes(quotes: Quote[], sources: string[]): string[] {
  throw new Error("Not implemented: wrongQuotes");
}
