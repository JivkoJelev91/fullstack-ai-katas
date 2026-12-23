// Runs your function with one example from task16.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:16   Example 2: npm run try:backend:16 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { embedChunks } from "./task16";

// The embedder of the examples: gives `vectors` only for exactly `texts` in one call, like in the tests.
function embedderFor(texts: string[], vectors: number[][]) {
  return {
    dimensions: vectors[0]!.length,
    does: `for ${JSON.stringify(texts)} gives ${JSON.stringify(vectors)}`,
    async embed(got: string[]) {
      if (JSON.stringify(got) !== JSON.stringify(texts)) throw new Error(`embed got ${JSON.stringify(got)}: send all texts in one call`);
      return vectors;
    },
  };
}

const run = (documentId: string, texts: string[], vectors: number[][]) => embedChunks(documentId, texts, embedderFor(texts, vectors));

await tryExample(1, {
  1: () => run("d1", ["Cats purr.", "Dogs bark."], [[1, 0], [0, 1]]),
  2: () => run("notes", ["a", "b", "c"], [[1, 1], [2, 2], [3, 3]]),
  3: () => run("d2", ["same", "same"], [[5, 5], [6, 6]]),
});
