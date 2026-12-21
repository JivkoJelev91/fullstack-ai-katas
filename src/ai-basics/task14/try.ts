// Runs your function with one example from task14.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:14   Example 2: npm run try:basics:14 2   (for F5, change the number after tryExample)
import type { ChatMessage } from "../../ai/shared/llm";
import { fakeLLM, tryExample } from "../try-helpers";
import { compact } from "./task14";

const messages: ChatMessage[] = [
  { role: "user", content: "I am Ana" },
  { role: "assistant", content: "Hi Ana" },
  { role: "user", content: "Who am I?" },
];

await tryExample(1, {
  1: () => compact(messages, 1, fakeLLM("The user is Ana.")),
  2: () => compact(messages, 2, fakeLLM("Ana said hi.")),
  3: () => compact(messages, 3, fakeLLM("The user is Ana.")),
  4: () => compact([], 1, fakeLLM("The user is Ana.")),
});
