/**
 * BASIC-005: Ask Again
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:basics:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { z } from "zod";
import type { ChatMessage, LLMClient } from "../../ai/shared/llm";

const ticketSchema = z.object({
  category: z.enum(["billing", "bug", "other"]),
  urgent: z.boolean(),
});

export type Ticket = z.infer<typeof ticketSchema>;

/** Returns the ticket, or null if the text is not a valid ticket. */
export function readTicket(text: string): Ticket | null {
  try {
    return ticketSchema.safeParse(JSON.parse(text)).data ?? null;
  } catch {
    return null;
  }
}

/** Done for you: sends the conversation to the model and returns what the model wrote. */
async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
  return answer.text;
}

export async function askForTicket(question: string, llm: LLMClient): Promise<Ticket> {
  throw new Error("Not implemented: askForTicket");
}
