import { describe, expect, it } from "vitest";
import { INSTRUCTIONS, ask } from "../../src/ai-sdk/task1/task1";
import { sdkModel, text, whenPrompt } from "../support/mock-ai-sdk";

// Tests 1-2 are the examples in task1.md, with the same data. Every test checks only what ask returns.
// The fake model answers only when it gets INSTRUCTIONS and the question; otherwise it answers "the model got: ...".
const answers = (question: string, answer: string, tokens?: { input: number; output: number }) =>
  sdkModel(whenPrompt([{ role: "system", content: INSTRUCTIONS }, { role: "user", content: question }], text(answer, tokens)));

describe("SDK-001", () => {
  it("1. Example 1: \"What is RAG?\" → { text: \"Search, then answer.\", totalTokens: 15 }", async () => {
    expect(await ask("What is RAG?", answers("What is RAG?", "Search, then answer."))).toEqual({ text: "Search, then answer.", totalTokens: 15 });
  });

  it("2. Example 2: \"Hi\" → { text: \"Hello.\", totalTokens: 10 }", async () => {
    expect(await ask("Hi", answers("Hi", "Hello.", { input: 8, output: 2 }))).toEqual({ text: "Hello.", totalTokens: 10 });
  });
});
