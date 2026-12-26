/**
 * AGENT-007: Give Work to Subagents
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:agents:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage, LLMClient } from "../../ai/shared/llm";

/** What one subagent did: its task and its short answer. */
export interface Report {
  task: string;
  answer: string;
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in delegate, at the bottom of the file.
// ============================================================================

/** Sends the messages to the model and gives its text. Throws when the model throws. */
export async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const response = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 300, messages });
  return response.text;
}

/** The text for the main agent: the question, an empty line, then one line for every report. */
export function mainPrompt(question: string, reports: Report[]): string {
  return [question, "", ...reports.map((report) => `${report.task}: ${report.answer}`)].join("\n");
}

// ============================================================================
// YOUR CODE: only inside this function.
// question: what the user wants. tasks: one for each subagent. llm: the model, for ask(llm, messages).
// The message of an error: (error as Error).message
// ============================================================================

export async function delegate(question: string, tasks: string[], llm: LLMClient): Promise<string> {
  throw new Error("Not implemented: delegate");
}
