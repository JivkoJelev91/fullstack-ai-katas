import type { LLMClient } from "../../ai/shared/llm";
import { splitIntoChunks, type Chunk } from "./chunker";
import { ARTICLES } from "./data";
import { completeReliably, sleep } from "./llm-client";
import { supportPrompt } from "./prompts";
import { search } from "./retriever";

export const MODEL = "claude-haiku-5-5";
export const TOP_K = 2;

export interface Answer {
  answer: string;
  /** The chunks that were sent to the model, the best first. */
  sources: Chunk[];
}

/** Answers a question about the shop's rules from the help articles. */
export async function answerQuestion(question: string, llm: LLMClient): Promise<Answer> {
  const chunks = ARTICLES.flatMap(splitIntoChunks);
  const sources = search(question, chunks, TOP_K);
  const response = await completeReliably(
    llm,
    {
      model: MODEL,
      maxTokens: 300,
      temperature: 0,
      messages: [
        { role: "system", content: supportPrompt(sources) },
        { role: "user", content: question },
      ],
    },
    { retries: 2, wait: sleep },
  );
  return { answer: response.text, sources };
}
