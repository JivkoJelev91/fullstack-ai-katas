/**
 * SDK-005: Chat with History
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:sdk:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { generateText, type LanguageModel, type ModelMessage } from "ai";

export const INSTRUCTIONS = "You are a helpful bike shop assistant.";

/** One message of the chat, as the app keeps it. */
export interface Turn {
  from: "me" | "bot";
  text: string;
}

// const result = await generateText({ model, instructions, messages });
// result.text is what the model wrote
export async function chat(model: LanguageModel, history: Turn[], question: string): Promise<string> {
  throw new Error("Not implemented: chat");
}
