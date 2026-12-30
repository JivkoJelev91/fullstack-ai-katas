/**
 * AGENT-008: One Subagent Fails
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:agents:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../../ai/shared/llm";

/** What one subagent did: its task and its short answer. */
export interface Report {
  task: string;
  answer: string;
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in askSubagents, at the bottom of the file.
// ============================================================================

/** One subagent: asks the model only about this task and gives its text. Throws when the model throws. */
async function askSubagent(llm: LLMClient, task: string): Promise<string> {
  const response = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 300, messages: [{ role: "user", content: task }] });
  return response.text;
}

// ============================================================================
// YOUR CODE: only inside this function.
// await askSubagent(llm, task) gives the answer for one task, or throws. The message of an error: (error as Error).message
// ============================================================================
export async function askSubagents(tasks: string[], llm: LLMClient): Promise<Report[]> {
  throw new Error("Not implemented: askSubagents");
}
