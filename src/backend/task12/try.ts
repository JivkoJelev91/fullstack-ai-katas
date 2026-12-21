// Runs your function with one example from task12.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:12   Example 2: npm run try:backend:12 2   (for F5, change the number after tryExample)
import type { ChatMessage } from "../shared";
import { tryExample } from "../../ai-basics/try-helpers";
import { buildChat } from "./task12";

const messages: ChatMessage[] = [
  { role: "user", content: "Where should I go?" },
  { role: "assistant", content: "Lisbon." },
];
const pizza: ChatMessage[] = [
  { role: "user", content: "One pizza, please" },
  { role: "assistant", content: "Which one?" },
  { role: "user", content: "Margherita" },
  { role: "assistant", content: "Anything else?" },
];

await tryExample(1, {
  1: () => buildChat(messages, "And in winter?"),
  2: () => buildChat([], "Hi"),
  3: () => buildChat([{ role: "assistant", content: "Hello! How can I help?" }], "Book a table for two"),
  4: () => buildChat(pizza, "A cola"),
  5: () => buildChat([{ role: "assistant", content: "Is that all?" }], "  ok?  "),
});
