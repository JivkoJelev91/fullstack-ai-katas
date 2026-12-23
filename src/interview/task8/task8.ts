/**
 * INT-008: Fix the Search
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:interview:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface Doc {
  title: string;
  text: string;
}

// ============================================================================
// YOUR CODE: only inside this function: find and fix the 3 bugs.
// docs: all documents. query: the words to look for. a.localeCompare(b) is negative when a comes before b in the alphabet.
// ============================================================================

export function search(docs: Doc[], query: string): Doc[] {
  const words = query.split(" ");
  return docs
    .filter((doc) => words.some((word) => doc.text.includes(word)))
    .sort((a, b) => b.title.localeCompare(a.title));
}
