/**
 * SDK-006: What the Agent Did
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:sdk:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { generateText, isStepCount, tool, type LanguageModel } from "ai";
import { z } from "zod";

export interface Order {
  status: string;
}

export interface AgentReport {
  text: string;
  steps: number;
  toolsUsed: string[];
  totalTokens: number | undefined;
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in askWithReport, at the bottom of the file.
// ============================================================================

/** The tool from SDK-003, already written. */
function getOrder(findOrder: (orderId: string) => Promise<Order>) {
  return tool({
    description: "Find an order by its id",
    inputSchema: z.object({ orderId: z.string() }),
    execute: async ({ orderId }) => findOrder(orderId),
  });
}

// ============================================================================
// YOUR CODE: only inside this function.
// question: what the user asks. model: the model. findOrder: you only pass it to getOrder.
// How the tool is passed:
//   const result = await generateText({ model, prompt, tools: { getOrder: getOrder(findOrder) }, stopWhen: isStepCount(5) });
// ============================================================================

export async function askWithReport(
  question: string,
  model: LanguageModel,
  findOrder: (orderId: string) => Promise<Order>,
): Promise<AgentReport> {
  throw new Error("Not implemented: askWithReport");
}
