// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:1   Example 2: npm run try:basics:1 2   (for F5, change the number after tryExample)
import type { ChatMessage } from "../../ai/shared/llm";
import { tryExample } from "../try-helpers";
import { buildMessages } from "./task1";

const history: ChatMessage[] = [{ role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" }];

await tryExample(1, {
  1: () => buildMessages("Be short.", history, "What is RAG?"),
  2: () => buildMessages("Be short.", [], "What is RAG?"),
});
