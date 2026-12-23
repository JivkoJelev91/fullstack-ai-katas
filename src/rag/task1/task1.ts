/**
 * RAG-001: Split by Headings
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:rag:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Part {
  heading: string;
  text: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// line.startsWith("# ") says if a line starts with "# "; line.slice(2) is the line without its first 2 characters.
// ============================================================================

export function splitByHeading(text: string): Part[] {
  throw new Error("Not implemented: splitByHeading");
}
