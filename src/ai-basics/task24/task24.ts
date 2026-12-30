/**
 * BASIC-024: Examples in the Prompt
 * Specification: ./task24.md (in this folder)
 * Run the tests: npm run test:basics:24
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage } from "../../ai/shared/llm";

export interface Example {
  input: string;
  output: string;
}

export function buildMessages(instructions: string, examples: Example[], question: string): ChatMessage[] {
  throw new Error("Not implemented: buildMessages");
}
