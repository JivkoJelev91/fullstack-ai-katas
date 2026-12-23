// Runs your function with one example from task1.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:1   Example 2: npm run try:sdk:1 2   (for F5, change the number after tryExample)
import { sdkModel, text, whenPrompt } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { INSTRUCTIONS, ask } from "./task1";

// The fake model answers only when it gets INSTRUCTIONS and the question; otherwise it answers "the model got: ...".
const answers = (question: string, answer: string, tokens?: { input: number; output: number }) =>
  realSdkOr(sdkModel(whenPrompt([{ role: "system", content: INSTRUCTIONS }, { role: "user", content: question }], text(answer, tokens))));

await tryExample(1, {
  1: () => ask("What is RAG?", answers("What is RAG?", "Search, then answer.")),
  2: () => ask("Hi", answers("Hi", "Hello.", { input: 8, output: 2 })),
});
