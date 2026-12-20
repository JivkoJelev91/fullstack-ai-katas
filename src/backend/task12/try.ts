// Runs your function once, with Example 1 from task12.md. Only your console.log is shown.
// Run it: F5 in task12.ts, or npm run try:backend:12
import type { ChatMessage } from "../shared";
import { tryIt } from "../../ai-basics/try-helpers";
import { buildChat } from "./task12";

const messages: ChatMessage[] = [
  { role: "user", content: "Where should I go?" },
  { role: "assistant", content: "Lisbon." },
];
await tryIt(() => buildChat(messages, "And in winter?"));
