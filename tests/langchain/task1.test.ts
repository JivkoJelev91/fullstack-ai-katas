import { describe, expect, it } from "vitest";
import { makeChain } from "../../src/langchain/task1/task1";
import { RecordingChatModel } from "../support/fake-chat-model";

describe("LC-001", () => {
  it("fills the prompt, calls the model and returns the text", async () => {
    const model = new RecordingChatModel(["Bonjour"]);
    expect(await makeChain(model).invoke({ language: "French", text: "Hello" })).toBe("Bonjour");
    expect(model.transcript(0)).toEqual([
      { type: "system", content: "Translate to French." },
      { type: "human", content: "Hello" },
    ]);
  }, 20_000);

  it.each([
    ["German", "Thanks", "Danke"],
    ["Bulgarian", "Bread", "Хляб"],
    ["Italian", "Two words", "Due parole"],
    ["Spanish", "Yes", "Sí"],
  ])("%s: %s → %s", async (language, text, answer) => {
    const model = new RecordingChatModel([answer]);
    expect(await makeChain(model).invoke({ language, text })).toBe(answer);
    expect(model.transcript(0).map((message) => message.content)).toEqual(["Translate to " + language + ".", text]);
  }, 20_000);
});
