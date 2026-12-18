import type { Chunk } from "./chunker";

/** Lower-case words without punctuation, and without a plural "s": "Returns" → "return", "days" → "day". */
export function words(text: string): string[] {
  const all = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return all.map((word) => (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word));
}

const STOP_WORDS = new Set(["a", "an", "the", "i", "you", "do", "to", "is", "my", "can", "of", "in", "it", "and", "for", "how", "what", "have", "many", "much", "your", "at", "on", "with", "any", "we", "be"]);

/** The `k` chunks with the most question words in them, the best first. A tie keeps the order of `chunks`. */
export function search(question: string, chunks: Chunk[], k: number): Chunk[] {
  const wanted = new Set(words(question).filter((word) => !STOP_WORDS.has(word)));
  const scored = chunks.map((chunk, index) => {
    const found = new Set(words(chunk.text).filter((word) => wanted.has(word)));
    return { chunk, index, score: found.size };
  });
  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, k)
    .map((entry) => entry.chunk);
}
