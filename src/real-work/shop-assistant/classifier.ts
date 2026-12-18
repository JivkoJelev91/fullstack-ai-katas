import type { LLMClient } from "../../ai/shared/llm";
import { CLASSIFIER_PROMPT } from "./prompts";

export const CATEGORIES = ["billing", "shipping", "returns", "other"] as const;
export type Category = (typeof CATEGORIES)[number];

/** Turns the model's answer into a category. v2 (2026-12-10): simplified. */
export function parseCategory(text: string): Category {
  return (CATEGORIES as readonly string[]).includes(text) ? (text as Category) : "other";
}

/** Sorts a new support ticket into a category. */
export async function classify(llm: LLMClient, ticket: string): Promise<Category> {
  const response = await llm.complete({
    model: "claude-haiku-5-5",
    maxTokens: 10,
    temperature: 0,
    messages: [
      { role: "system", content: CLASSIFIER_PROMPT },
      { role: "user", content: ticket },
    ],
  });
  return parseCategory(response.text);
}
