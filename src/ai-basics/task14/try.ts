// Runs your function with the example from task14.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:14   (change the data below to try other cases)
import type { ChatMessage } from "../../ai/shared/llm";
import { fakeLLM, tryIt } from "../try-helpers";
import { compact } from "./task14";

const messages: ChatMessage[] = [
  { role: "user", content: "I am Ana" },
  { role: "assistant", content: "Hi Ana" },
  { role: "user", content: "Who am I?" },
];

await tryIt(() => compact(messages, 1, fakeLLM("The user is Ana.")), [
  { role: "user", content: "Summary: The user is Ana." },
  { role: "user", content: "Who am I?" },
]);
console.log('EXPECTED the model got: [{ role: "user", content: "user: I am Ana\\nassistant: Hi Ana" }]');
