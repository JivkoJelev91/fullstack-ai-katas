/**
 * BASIC-011: Answer from Sources
 * Specification: ./task11.md (in this folder)
 * Run the tests: npm run test:basics:11
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage, LLMClient } from "../../ai/shared/llm";

/** Done for you: sends the messages to the model and returns what the model wrote. */
async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
  return answer.text;
}

export async function answerFromSources(question: string, sources: string[], llm: LLMClient): Promise<string> {
  throw new Error("Not implemented: answerFromSources");
}
