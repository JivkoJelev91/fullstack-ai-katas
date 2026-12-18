/**
 * AI-005: Ask Another Model
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:ai:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../shared/llm";

// Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages: [{ role: "user", content: question }] });
//   answer.text is what the model wrote
export async function askAny(question: string, models: LLMClient[]): Promise<string> {
  throw new Error("Not implemented: askAny");
}
