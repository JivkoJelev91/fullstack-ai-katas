// The fake reranker of the examples. Used by ./try.ts and tests/rag/task7.test.ts. You don't write code here.
import type { Score } from "./task7";

export const chunks = ["Phone cases and colours", "Return a broken phone in 30 days", "How to charge your phone"];

const scores: Record<string, number[]> = {
  "My phone is broken. What now?": [0.2, 0.9, 0.4],
  "The battery is empty": [0.1, 0.3, 0.8],
  "Tell me about phones": [0.5, 0.1, 0.5],
};

export const score: Score = async (question, chunk) => {
  const number = scores[question]?.[chunks.indexOf(chunk)];
  if (number === undefined) throw new Error(`score got: ${JSON.stringify(question)}, ${JSON.stringify(chunk)}`);
  return number;
};
