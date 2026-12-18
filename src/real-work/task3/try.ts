// Repro of WORK-003: a chat of 40 messages, and the input tokens of every request. Run it: npm run try:work:3
import type { ChatMessage } from "../../ai/shared/llm";
import { buildMessages } from "../shop-assistant/history";
import { AGENT_PROMPT } from "../shop-assistant/prompts";

/** About 4 characters are one token. */
const tokens = (messages: ChatMessage[]) => Math.ceil(messages.reduce((sum, m) => sum + m.content.length, 0) / 4);

const history: ChatMessage[] = [];
let total = 0;
for (let n = 1; n <= 40; n++) {
  const question = `Question number ${n} about my order, with a few more words in it.`;
  const input = tokens(buildMessages(AGENT_PROMPT, history, question));
  total += input;
  if ([1, 10, 20, 40].includes(n)) console.log(`message ${String(n).padStart(2)}   input ${String(input).padStart(4)} tokens`);
  history.push({ role: "user", content: question }, { role: "assistant", content: "Here is a short answer to that question." });
}
console.log("OUTPUT:   one chat of 40 messages =", total, "input tokens (before the fix: 21868)");
console.log("EXPECTED: the input stops growing after message 10");
