/**
 * SDK-001: First Call with the AI SDK
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:sdk:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { generateText, type LanguageModel } from "ai";

export const INSTRUCTIONS = "Answer in one short sentence.";

// const result = await generateText({ model, instructions, prompt });
// result.text              what the model wrote
// result.usage.totalTokens input + output tokens
export async function ask(question: string, model: LanguageModel): Promise<{ text: string; totalTokens: number | undefined }> {
  throw new Error("Not implemented: ask");
}
