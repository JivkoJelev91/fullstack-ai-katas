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

export function search(docs: Doc[], query: string): Doc[] {
  const words = query.split(" ");
  return docs
    .sort((a, b) => a.title.localeCompare(b.title))
    .filter((doc) => words.some((word) => doc.text.includes(word)));
}
