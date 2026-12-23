import { describe, expect, it } from "vitest";
import { embedChunks } from "../../src/backend/task16/task16";

// Tests 1-3 are the examples in task16.md, with the same data. Every test checks only what embedChunks returns.
// npm run test:backend:16 1 runs only test 1; npm run try:backend:16 1 runs the same call without the tests.

/** Gives `vectors` only for exactly `texts` in one call; any other call throws, so it shows up in OUTPUT. */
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

describe("BACKEND-016", () => {
  it("1. Example 1: d1, two texts", async () => {
    const texts = ["Cats purr.", "Dogs bark."];
    expect(await embedChunks("d1", texts, embedderFor(texts, [[1, 0], [0, 1]]))).toEqual([
      { id: "d1:0", text: "Cats purr.", vector: [1, 0] },
      { id: "d1:1", text: "Dogs bark.", vector: [0, 1] },
    ]);
  });

  it("2. Example 2: notes, three texts", async () => {
    const texts = ["a", "b", "c"];
    expect(await embedChunks("notes", texts, embedderFor(texts, [[1, 1], [2, 2], [3, 3]]))).toEqual([
      { id: "notes:0", text: "a", vector: [1, 1] },
      { id: "notes:1", text: "b", vector: [2, 2] },
      { id: "notes:2", text: "c", vector: [3, 3] },
    ]);
  });

  it("3. Example 3: d2, two equal texts", async () => {
    const texts = ["same", "same"];
    expect(await embedChunks("d2", texts, embedderFor(texts, [[5, 5], [6, 6]]))).toEqual([
      { id: "d2:0", text: "same", vector: [5, 5] },
      { id: "d2:1", text: "same", vector: [6, 6] },
    ]);
  });
});
