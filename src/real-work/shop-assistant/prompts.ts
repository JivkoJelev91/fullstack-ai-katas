import type { Chunk } from "./chunker";

/** The system prompt of answerQuestion, with the chunks the search found. */
export function supportPrompt(sources: Chunk[]): string {
  const list = sources.map((chunk) => `[${chunk.id}] ${chunk.text}`).join("\n");
  return `You are the support assistant of Bolt Shop. Answer only from the sources below. If they don't have the answer, say you don't know.\n\nSources:\n${list}`;
}

export const AGENT_PROMPT = "You are the support assistant of Bolt Shop. Use the tools to look at the customer's orders. Never guess an order's status.";

// v2 (2026-12-10): shorter, the model now answers with one word.
export const CLASSIFIER_PROMPT = "Sort the support ticket into one category: billing, shipping, returns or other. Answer with the category only.";
