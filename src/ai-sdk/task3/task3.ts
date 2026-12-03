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

// const myTool = tool({ description, inputSchema, execute: async (input) => ... });
// await generateText({ model, prompt, tools: { myTool }, stopWhen: isStepCount(5) });
export async function askAboutOrder(
  question: string,
  model: LanguageModel,
  findOrder: (orderId: string) => Promise<Order>,
): Promise<string> {
  throw new Error("Not implemented: askAboutOrder");
}
