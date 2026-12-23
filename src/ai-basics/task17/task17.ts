/**
 * BASIC-017: A Model as a Judge
 * Specification: ./task17.md (in this folder)
 * Run the tests: npm run test:basics:17
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../../ai/shared/llm";

export interface Verdict {
  passed: boolean;
  reason: string;
}

// ============================================================================
// YOUR CODE: only inside judge. Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
//   answer.text is what the model wrote
// ============================================================================
export async function judge(answer: string, rule: string, llm: LLMClient): Promise<Verdict> {
  throw new Error("Not implemented: judge");
}
