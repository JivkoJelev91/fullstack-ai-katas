/**
 * BACKEND-014: Stop at the Budget
 * Specification: ./task14.md (in this folder)
 * Run the tests: npm run test:backend:14
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { CompletionResponse, LLMClient } from "../shared";

export const costOf = (answer: CompletionResponse) => answer.usage.inputTokens + answer.usage.outputTokens;

// Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages: [{ role: "user", content: question }] });
//   answer.text is what the model wrote
export async function ask(userId: string, question: string, llm: LLMClient, spent: Map<string, number>, budget: number): Promise<string> {
  throw new Error("Not implemented: ask");
}
