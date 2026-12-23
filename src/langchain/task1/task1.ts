/**
 * LC-001: Prompt, Model, Text
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:langchain:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { BaseChatModel } from "@langchain/core/language_models/chat_models";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import type { Runnable } from "@langchain/core/runnables";

// ============================================================================
// YOUR CODE: only inside this function.
// ChatPromptTemplate.fromMessages([[role, text], ...]) makes the prompt part; a role is "system" or "human".
// new StringOutputParser() makes the last part.
// a.pipe(b) joins two parts and returns one new part, which has pipe too.
// ============================================================================

export function makeChain(model: BaseChatModel): Runnable<{ language: string; text: string }, string> {
  throw new Error("Not implemented: makeChain");
}
