/**
 * BASIC-021: Don't Pay Twice
 * Specification: ./task21.md (in this folder)
 * Run the tests: npm run test:basics:21
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../../ai/shared/llm";

// ============================================================================
// YOUR CODE: only inside cachedAsk. Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages: [{ role: "user", content: question }] });
//   answer.text is what the model wrote
// cache.get(question) is the saved answer (undefined when there is none); cache.set(question, answer) saves one.
// ============================================================================
export async function cachedAsk(question: string, cache: Map<string, string>, llm: LLMClient): Promise<string> {
  throw new Error("Not implemented: cachedAsk");
}
