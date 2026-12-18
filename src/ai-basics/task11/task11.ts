/**
 * BASIC-011: Answer from Sources
 * Specification: ./task11.md (in this folder)
 * Run the tests: npm run test:basics:11
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../../ai/shared/llm";

// Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
//   answer.text is what the model wrote
export async function answerFromSources(question: string, sources: string[], llm: LLMClient): Promise<string> {
  throw new Error("Not implemented: answerFromSources");
}
