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

/** Already written: the system message for the router. */
export function routerPrompt(agents: Agent[]): string {
  return [
    "Choose the agent for the question. Answer with its name only.",
    ...agents.map((agent) => `${agent.name}: ${agent.description}`),
  ].join("\n");
}

// Call the model like this:
//   const reply = await llm.complete({ model: "...", maxTokens: ..., messages: [{ role: "system", content: "..." }, { role: "user", content: "..." }] });
//   reply.text is what the model wrote
export async function route(question: string, agents: Agent[], llm: LLMClient): Promise<{ agent: string; answer: string }> {
  throw new Error("Not implemented: route");
}
