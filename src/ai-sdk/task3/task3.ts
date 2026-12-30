/**
 * SDK-003: An Agent with a Tool
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:sdk:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { generateText, isStepCount, tool, type LanguageModel } from "ai";
import { z } from "zod";

export interface Order {
  status: string;
}

// ============================================================================
// YOUR CODE: only inside this function.
// question: what the user asks. model: the model. findOrder(orderId): gives { status }; the tool calls it.
// How a tool looks in the AI SDK, with other data (an exchange rate):
//   const getRate = tool({
//     description: "Get today's exchange rate from EUR to a currency",
//     inputSchema: z.object({ currency: z.string() }),
//     execute: async ({ currency }) => ({ currency, rate: 1.1 }),   // the model sent { currency: "USD" }
//   });
//   const result = await generateText({
//     model,
//     prompt: "How many dollars is one euro?",
//     tools: { getRate },          // the key is the tool's name: the model asks for "getRate"
//     stopWhen: isStepCount(3),    // at most 3 steps
//   });
//   result.text                    // "One euro is 1.1 dollars."
// ============================================================================

export async function askAboutOrder(
  question: string,
  model: LanguageModel,
  findOrder: (orderId: string) => Promise<Order>,
): Promise<string> {
  throw new Error("Not implemented: askAboutOrder");
}
