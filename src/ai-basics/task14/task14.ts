/**
 * BASIC-014: Summarize Old Messages
 * Specification: ./task14.md (in this folder)
 * Run the tests: npm run test:basics:14
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage, LLMClient } from "../../ai/shared/llm";

// ============================================================================
// YOUR CODE: only inside this function.
// Call the model like this:
//   const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
//   answer.text is what the model wrote
// messages.slice(-keep) gives the last keep messages, messages.slice(0, -keep) the ones before them.
// ============================================================================
export async function compact(messages: ChatMessage[], keep: number, llm: LLMClient): Promise<ChatMessage[]> {
  throw new Error("Not implemented: compact");
}
