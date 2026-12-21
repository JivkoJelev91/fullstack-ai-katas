/**
 * AI-001: Who Needs Help First
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:ai:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage, LLMClient } from "../shared/llm";

export interface Triage {
  priority: string;
  human: boolean;
}

/** Done for you: sends the conversation to the model and returns what the model wrote. */
async function ask(llm: LLMClient, messages: ChatMessage[]): Promise<string> {
  const answer = await llm.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages });
  return answer.text;
}

export async function triage(question: string, plan: "free" | "paid", llm: LLMClient): Promise<Triage> {
  const text = await ask(llm, [{ role: "user", content: question }]); // the model's answer, JSON like {"priority":"high"}
  let priority: string = JSON.parse(text).priority;

  if (plan === "free" && priority === "urgent") {
    priority = "high";
  }

  const human = plan === "paid" && (priority === "high" || priority === "urgent");

  return { priority, human };
}
