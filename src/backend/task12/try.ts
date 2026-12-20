// Runs your function once, with the example from task12.md. Only your console.log is shown.
// Run it: F5 in task12.ts, or npm run try:backend:12
import type { ChatMessage } from "../shared";
import { fakeLLM, tryIt } from "../../ai-basics/try-helpers";
import { sendMessage } from "./task12";

const messages: ChatMessage[] = [
  { role: "user", content: "Where should I go?" },
  { role: "assistant", content: "Lisbon." },
];
await tryIt(() => sendMessage(messages, "And in winter?", fakeLLM("Tenerife.")));
