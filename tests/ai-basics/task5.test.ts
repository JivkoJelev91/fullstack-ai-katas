import { describe, expect, it } from "vitest";
import { askForTicket } from "../../src/ai-basics/task5/task5";
import { reply, scriptedLLM } from "../support/mock-llm";

const good = reply('{"category":"bug","urgent":true}');
const billing = reply('{"category":"billing","urgent":false}');

describe("BASIC-005", () => {
  it("returns a valid first answer with one model call", async () => {
    const { llm, calls } = scriptedLLM(good);
    expect(await askForTicket("The app crashes", llm)).toEqual({ category: "bug", urgent: true });
    expect(calls, "a valid first answer needs only one call").toHaveLength(1);
    expect(calls[0]!.messages).toEqual([{ role: "user", content: "The app crashes" }]);
  });

  it("asks again after an invalid answer", async () => {
    const { llm, calls } = scriptedLLM(reply("Sure!"), billing);
    expect(await askForTicket("I was charged twice", llm)).toEqual({ category: "billing", urgent: false });
    expect(calls).toHaveLength(2);
  });

  it("sends the question, the bad answer and a correction the second time", async () => {
    const { llm, calls } = scriptedLLM(reply("Sure!"), billing);
    await askForTicket("I was charged twice", llm);
    expect(calls[1]!.messages).toEqual([
      { role: "user", content: "I was charged twice" },
      { role: "assistant", content: "Sure!" },
      { role: "user", content: expect.any(String) },
    ]);
  });

  it("throws after two invalid answers", async () => {
    const { llm, calls } = scriptedLLM(reply("Hm"), reply("Sorry!"));
    await expect(askForTicket("Hello?", llm)).rejects.toThrow();
    expect(calls, "the model must be called exactly twice").toHaveLength(2);
  });

  it.each([
    { category: "billing", urgent: false },
    { category: "other", urgent: true },
  ])("returns %j, also from the second answer", async (ticket) => {
    expect(await askForTicket("Help", scriptedLLM(reply(JSON.stringify(ticket))).llm)).toEqual(ticket);
    expect(await askForTicket("Help", scriptedLLM(reply("Hm"), reply(JSON.stringify(ticket))).llm)).toEqual(ticket);
  });

  it("asks again when the JSON has a wrong category", async () => {
    const { llm, calls } = scriptedLLM(reply('{"category":"pizza","urgent":true}'), good);
    expect(await askForTicket("Help", llm)).toEqual({ category: "bug", urgent: true });
    expect(calls).toHaveLength(2);
  });
});
