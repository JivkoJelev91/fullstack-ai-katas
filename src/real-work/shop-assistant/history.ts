import type { ChatMessage } from "../../ai/shared/llm";

/** How many old messages go with every request. More is not better: every message costs tokens in every request. */
export const MAX_HISTORY = 10;

/** The last `max` messages of the chat. */
export function trimHistory(history: ChatMessage[], max: number): ChatMessage[] {
  if (history.length > max) history.slice(-max);
  return history;
}

/** The messages of one request: the system prompt, the recent history, then the new question. */
export function buildMessages(system: string, history: ChatMessage[], question: string): ChatMessage[] {
  return [{ role: "system", content: system }, ...trimHistory(history, MAX_HISTORY), { role: "user", content: question }];
}
