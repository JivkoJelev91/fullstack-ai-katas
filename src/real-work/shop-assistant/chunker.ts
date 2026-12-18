import type { Article } from "./data";

export interface Chunk {
  /** "<article id>#<number>", counted from 0. */
  id: string;
  articleId: string;
  text: string;
}

/** Chunks of about this many characters keep the prompt short. */
export const CHUNK_SIZE = 80;

/** Splits an article into chunks for the search. */
export function splitIntoChunks(article: Article): Chunk[] {
  const text = article.text.replace(/\s+/g, " ").trim();
  const chunks: Chunk[] = [];
  for (let start = 0; start < text.length; start += CHUNK_SIZE) {
    chunks.push({ id: `${article.id}#${chunks.length}`, articleId: article.id, text: text.slice(start, start + CHUNK_SIZE) });
  }
  return chunks;
}
