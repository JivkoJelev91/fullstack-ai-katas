// Runs your function with one example from task14.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:14   Example 2: npm run try:basics:14 2   (for F5, change the number after tryExample)
// Like in the tests, the model answers only to the right message; any other message → "the model got: ...".
import type { ChatMessage } from "../../ai/shared/llm";
import { fakeLLM, fakeLLMWhen, tryExample } from "../try-helpers";
import { compact } from "./task14";

const messages: ChatMessage[] = [
  { role: "user", content: "I am Ana" },
  { role: "assistant", content: "Hi Ana" },
  { role: "user", content: "Who am I?" },
];
const four: ChatMessage[] = [
  { role: "user", content: "Book a table" },
  { role: "assistant", content: "For how many?" },
  { role: "user", content: "Two" },
  { role: "assistant", content: "Done, 19:00." },
];
const user = (content: string) => [{ role: "user", content }];

await tryExample(1, {
  1: () => compact(messages, 1, fakeLLMWhen(user("user: I am Ana\nassistant: Hi Ana"), "The user is Ana.")),
  2: () => compact(messages, 2, fakeLLMWhen(user("user: I am Ana"), "Ana said hi.")),
  3: () => compact(messages, 3, fakeLLM("The user is Ana.")),
  4: () => compact(four, 2, fakeLLMWhen(user("user: Book a table\nassistant: For how many?"), "Table for two.")),
});
