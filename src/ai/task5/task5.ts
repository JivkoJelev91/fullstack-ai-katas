/**
 * AI-005: Ask Another Model
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:ai:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage, LLMClient } from "../shared/llm";

/** Done for you: sends the conversation to the model and returns what the model wrote. */
async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
  return answer.text;
}

export async function askAny(question: string, models: LLMClient[]): Promise<string> {
  throw new Error("Not implemented: askAny");
}
