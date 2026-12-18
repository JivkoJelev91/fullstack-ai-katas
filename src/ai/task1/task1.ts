/**
 * AI-001: Who Needs Help First
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:ai:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../shared/llm";

export interface Triage {
  priority: string;
  human: boolean;
}

// Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages: [{ role: "user", content: question }] });
//   answer.text is what the model wrote
export async function triage(question: string, plan: "free" | "paid", llm: LLMClient): Promise<Triage> {
  throw new Error("Not implemented: triage");
}
