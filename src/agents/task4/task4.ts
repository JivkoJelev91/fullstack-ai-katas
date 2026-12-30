/**
 * AGENT-004: Route to the Right Agent
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:agents:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../../ai/shared/llm";

export interface Agent {
  name: string;
  description: string;
  answer(question: string): Promise<string>;
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in route, at the bottom of the file.
// ============================================================================

/** Already written: the system message for the router. */
export function routerPrompt(agents: Agent[]): string {
  return [
    "Choose the agent for the question. Answer with its name only.",
    ...agents.map((agent) => `${agent.name}: ${agent.description}`),
  ].join("\n");
}

/** Already written: asks the router model which agent should answer. Gives the text it wrote, or throws. */
async function askRouter(question: string, agents: Agent[], llm: LLMClient): Promise<string> {
  const response = await llm.complete({
    model: "claude-haiku-5-5",
    maxTokens: 20,
    messages: [
      { role: "system", content: routerPrompt(agents) },
      { role: "user", content: question },
    ],
  });
  return response.text;
}

// ============================================================================
// YOUR CODE: only inside this function.
// await askRouter(question, agents, llm) gives what the router wrote, or throws.
// await agent.answer(question) gives the answer of an agent.
// ============================================================================
export async function route(question: string, agents: Agent[], llm: LLMClient): Promise<{ agent: string; answer: string }> {
  throw new Error("Not implemented: route");
}
