// Texts → vectors, for the search in documents (step 8). Chosen by .env, like the model.
// Vectors from two different embedders can't be compared: after a change, make the vectors of all documents again.
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { embedMany } from "ai";
import "dotenv/config";
import { fakeVector } from "./fake";

const { EMBEDDING_URL, EMBEDDING_MODEL, EMBEDDING_API_KEY } = process.env;

/** One vector for every text, in the same order. */
export async function embed(texts: string[]): Promise<number[][]> {
  if (!EMBEDDING_URL || !EMBEDDING_MODEL) return texts.map(fakeVector);
  const provider = createOpenAICompatible({ name: "embedder", baseURL: EMBEDDING_URL, apiKey: EMBEDDING_API_KEY || undefined });
  const { embeddings } = await embedMany({ model: provider.embeddingModel(EMBEDDING_MODEL), values: texts });
  return embeddings;
}
