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

// ============================================================================
// YOUR CODE: only inside this function.
// model: the model. history: the chat so far, oldest first. question: the new question.
// How the AI SDK is called with messages:
//   const result = await generateText({ model, instructions, messages });
//   messages: ModelMessage[], each { role: "user" | "assistant", content: "..." }
//   result.text is what the model wrote
// ============================================================================

export async function chat(model: LanguageModel, history: Turn[], question: string): Promise<string> {
  const messages: ModelMessage[] = history.map(turn => {
    const role = turn.from === 'me' ? 'user' : 'assistant';
    return { role, content: turn.text };
  });
  messages.push({ role: 'user', content: question });
  const result = await generateText({
    model,
    instructions: INSTRUCTIONS,
    messages,
  });

  return result.text;
}
