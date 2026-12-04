import { describe, expect, it } from "vitest";
import { INSTRUCTIONS, ask } from "../../src/ai-sdk/task1/task1";
import { sdkModel, text } from "../support/mock-ai-sdk";

describe("SDK-001", () => {
  it("returns the text and the tokens", async () => {
    const model = sdkModel(text("Search, then answer."));
    expect(await ask("What is RAG?", model)).toEqual({ text: "Search, then answer.", totalTokens: 15 });
  });

  it("sends the instructions and the question", async () => {
    const model = sdkModel(text("Search, then answer."));
    await ask("What is RAG?", model);
    expect(model.doGenerateCalls[0]!.prompt).toMatchObject([
      { role: "system", content: INSTRUCTIONS },
      { role: "user", content: [{ type: "text", text: "What is RAG?" }] },
    ]);
  });

  it.each([
    ["Hi", "Hello."],
    ["How much is 2 + 2?", "4"],
    ["Say nothing", ""],
    ["Who are you?", "A model."],
  ])("question %j → %j", async (question, answer) => {
    expect((await ask(question, sdkModel(text(answer)))).text).toBe(answer);
  });
});
