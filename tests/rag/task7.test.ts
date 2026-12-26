import { describe, expect, it } from "vitest";
import { chunks, score } from "../../src/rag/task7/reranker";
import { rerank } from "../../src/rag/task7/task7";

// Tests 1-5 are the examples in task7.md, with the same data. Every test checks only what rerank returns.
// npm run test:rag:7 1 runs only test 1; npm run try:rag:7 1 runs the same call without the tests.

const [cases, broken, charge] = chunks;

describe("RAG-007", () => {
  it("1. Example 1: scores 0.2, 0.9, 0.4, keep 2", async () => {
    expect(await rerank("My phone is broken. What now?", chunks, score, 2)).toEqual([broken, charge]);
  });

  it("2. Example 2: scores 0.1, 0.3, 0.8, keep 1", async () => {
    expect(await rerank("The battery is empty", chunks, score, 1)).toEqual([charge]);
  });

  it("3. Example 3: scores 0.5, 0.1, 0.5, keep 2", async () => {
    expect(await rerank("Tell me about phones", chunks, score, 2)).toEqual([cases, charge]);
  });

  it("4. Example 4: keep 10, more than there are", async () => {
    expect(await rerank("My phone is broken. What now?", chunks, score, 10)).toEqual([broken, charge, cases]);
  });

  it("5. Example 5: no chunks", async () => {
    expect(await rerank("My phone is broken. What now?", [], score, 2)).toEqual([]);
  });
});
