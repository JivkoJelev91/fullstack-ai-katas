/**
 * BASIC-001: Build the Messages
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:basics:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage } from "../../ai/shared/llm";

export function buildMessages(
  systemPrompt: string,
  history: ChatMessage[],
  question: string,
): ChatMessage[] {
  return [
    {
      content: systemPrompt,
      role: "system",
    },
    ...history,
    {
      content: question,
      role: "user",
    },
  ];
}
