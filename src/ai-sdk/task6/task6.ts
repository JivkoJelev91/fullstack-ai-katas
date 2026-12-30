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

/** Makes the tool from SDK-003. */
function makeGetOrder(findOrder: (orderId: string) => Promise<Order>) {
  return tool({
    description: "Find an order by its id",
    inputSchema: z.object({ orderId: z.string() }),
    execute: async ({ orderId }) => findOrder(orderId),
  });
}

// ============================================================================
// YOUR CODE: only inside this function.
// question: what the user asks. model: the model. findOrder: already passed to the tool.
// The call of the model is ready. You make the report from `result`.
// How result.steps looks, with other data (one tool, then the answer):
//   [
//     { text: "", toolCalls: [{ toolName: "getRate", input: { currency: "USD" } }] },
//     { text: "One euro is 1.1 dollars.", toolCalls: [] },
//   ]
// Every step and every tool call has more fields; you don't need them here.
// ============================================================================

export async function askWithReport(
  question: string,
  model: LanguageModel,
  findOrder: (orderId: string) => Promise<Order>,
): Promise<AgentReport> {
  const result = await generateText({
    model,
    prompt: question,
    tools: { getOrder: makeGetOrder(findOrder) },
    stopWhen: isStepCount(5),
  });
  const toolsUsed = [];

  for (const step of result.steps) {
    const toolNames = step.toolCalls.map(tool => tool.toolName);
    toolsUsed.push(...toolNames);
  }

  return {
    text: result.text,
    steps: result.steps.length,
    toolsUsed,
    totalTokens: result.usage.totalTokens,
  };
}
