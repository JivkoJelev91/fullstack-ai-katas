import { describe, expect, it } from "vitest";
import { cachedAsk } from "../../src/ai-basics/task21/task21";
import { reply, scriptedLLM } from "../support/mock-llm";

describe("BASIC-021", () => {
  it("calls the model only the first time", async () => {
    const { llm, complete } = scriptedLLM(reply("5 days"));
    const cache = new Map<string, string>();
    expect(await cachedAsk("How long?", cache, llm)).toBe("5 days");
    expect(await cachedAsk("How long?", cache, llm)).toBe("5 days");
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it("calls the model for another question", async () => {
    const { llm } = scriptedLLM(reply("5 days"), reply("10 euro"));
    const cache = new Map<string, string>();
    await cachedAsk("How long?", cache, llm);
    expect(await cachedAsk("How much?", cache, llm)).toBe("10 euro");
  });

  it("uses an answer that is already in the cache", async () => {
    const { llm, complete } = scriptedLLM(reply("new"));
    expect(await cachedAsk("How long?", new Map([["How long?", "old"]]), llm)).toBe("old");
    expect(complete).not.toHaveBeenCalled();
  });

  it("saves the answer in the cache", async () => {
    const cache = new Map<string, string>();
    await cachedAsk("How long?", cache, scriptedLLM(reply("5 days")).llm);
    expect([...cache]).toEqual([["How long?", "5 days"]]);
  });

  it("keeps the answers of different questions", async () => {
    const { llm, complete } = scriptedLLM(reply("A"), reply("B"));
    const cache = new Map<string, string>();
    const answers = [];
    for (const question of ["a?", "b?", "a?", "b?"]) answers.push(await cachedAsk(question, cache, llm));
    expect(answers).toEqual(["A", "B", "A", "B"]);
    expect(complete).toHaveBeenCalledTimes(2);
  });

  it("sends the question to the model", async () => {
    const { llm, calls } = scriptedLLM(reply("A"));
    await cachedAsk("Why?", new Map(), llm);
    expect(calls[0]!.messages).toEqual([{ role: "user", content: "Why?" }]);
  });
});
