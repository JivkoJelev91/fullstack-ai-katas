// Runs your function with the example from task1.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:1   (change the data below to try other cases)
import type { ChatMessage } from "../../ai/shared/llm";
import { tryIt } from "../try-helpers";
import { buildMessages } from "./task1";

const history: ChatMessage[] = [{ role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" }];

await tryIt(() => buildMessages("Be short.", history, "What is RAG?"), [
  { role: "system", content: "Be short." },
  { role: "user", content: "Hi" },
  { role: "assistant", content: "Hello!" },
  { role: "user", content: "What is RAG?" },
]);
