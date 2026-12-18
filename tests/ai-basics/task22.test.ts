import { describe, expect, it } from "vitest";
import { askUntilDone } from "../../src/ai-basics/task22/task22";
import { reply, scriptedLLM } from "../support/mock-llm";

const cut = (text: string) => reply(text, { stopReason: "max_tokens" });
const settings = { model: "claude-haiku-5-5", maxTokens: 50, temperature: 0 };

describe("BASIC-022", () => {
  it("returns the answer after one call when it is not cut off", async () => {
    const { llm, calls } = scriptedLLM(reply("Hi!"));
    expect(await askUntilDone(llm, "Hello")).toBe("Hi!");
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ ...settings, messages: [{ role: "user", content: "Hello" }] });
  });

  it("asks the model to continue a cut-off answer", async () => {
    const { llm, calls } = scriptedLLM(cut("Paris is the capital"), reply(" of France."));
    expect(await askUntilDone(llm, "Tell me about Paris.")).toBe("Paris is the capital of France.");
    expect(calls).toHaveLength(2);
    expect(calls[1]).toMatchObject({
      ...settings,
      messages: [
        { role: "user", content: "Tell me about Paris." },
        { role: "assistant", content: "Paris is the capital" },
        { role: "user", content: "Continue" },
      ],
    });
  });

  it("sends all messages in the third call", async () => {
    const { llm, calls } = scriptedLLM(cut("One, "), cut("two, "), reply("three."));
    expect(await askUntilDone(llm, "Count")).toBe("One, two, three.");
    expect(calls[2]!.messages).toEqual([
      { role: "user", content: "Count" },
      { role: "assistant", content: "One, " },
      { role: "user", content: "Continue" },
      { role: "assistant", content: "two, " },
      { role: "user", content: "Continue" },
    ]);
  });

  it("calls the model at most 3 times", async () => {
    const { llm, calls } = scriptedLLM(cut("a"), cut("b"), cut("c"), reply("d"));
    expect(await askUntilDone(llm, "Letters")).toBe("abc");
    expect(calls).toHaveLength(3);
  });

  it.each([
    ["the first call", [reply("Done.")], "Done."],
    ["the second call", [cut("Half "), reply("and half.")], "Half and half."],
  ])("stops after %s", async (_name, answers, expected) => {
    const { llm, calls } = scriptedLLM(...answers);
    expect(await askUntilDone(llm, "Q")).toBe(expected);
    expect(calls).toHaveLength(answers.length);
  });

  it("uses the same settings in every call", async () => {
    const { llm, calls } = scriptedLLM(cut("x"), cut("y"), reply("z"));
    await askUntilDone(llm, "Q");
    for (const call of calls) expect(call).toMatchObject(settings);
  });
});
