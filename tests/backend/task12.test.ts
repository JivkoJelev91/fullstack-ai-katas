import request from "supertest";
import { describe, expect, it } from "vitest";
import type { ChatMessage } from "../../src/backend/shared";
import { createApp, sendMessage } from "../../src/backend/task12/task12";
import { reply, scriptedLLM } from "../support/mock-llm";

const history = (): ChatMessage[] => [
  { role: "user", content: "Where should I go?" },
  { role: "assistant", content: "Lisbon." },
];
const question: ChatMessage = { role: "user", content: "And in winter?" };

describe("BACKEND-012", () => {
  it("returns the answer and saves both messages", async () => {
    const messages = history();
    expect(await sendMessage(messages, "And in winter?", scriptedLLM(reply("Tenerife.")).llm)).toBe("Tenerife.");
    expect(messages).toEqual([...history(), question, { role: "assistant", content: "Tenerife." }]);
  });

  it("sends the whole conversation to the model", async () => {
    const { llm, calls } = scriptedLLM(reply("Tenerife."));
    await sendMessage(history(), "And in winter?", llm);
    expect(calls[0]!.messages).toEqual([...history(), question]);
  });

  it("works in the endpoint", async () => {
    const res = await request(createApp(scriptedLLM(reply("Hello!")).llm)).post("/messages").send({ content: "Hi" });
    expect(res.body).toEqual({ reply: "Hello!" });
  });

  it("works with an empty conversation", async () => {
    const messages: ChatMessage[] = [];
    await sendMessage(messages, "Hi", scriptedLLM(reply("Hello!")).llm);
    expect(messages).toEqual([{ role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" }]);
  });

  it("sends the first exchange with the second message", async () => {
    const { llm, calls } = scriptedLLM(reply("Hello!"), reply("Fine."));
    const messages: ChatMessage[] = [];
    await sendMessage(messages, "Hi", llm);
    expect(await sendMessage(messages, "How are you?", llm)).toBe("Fine.");
    expect(calls[1]!.messages.map((message) => message.content)).toEqual(["Hi", "Hello!", "How are you?"]);
    expect(messages).toHaveLength(4);
  });

  it("the endpoint remembers the conversation", async () => {
    const { llm, calls } = scriptedLLM(reply("Hello!"), reply("Ann"));
    const app = createApp(llm);
    await request(app).post("/messages").send({ content: "I am Ann" });
    const res = await request(app).post("/messages").send({ content: "Who am I?" });
    expect(res.body).toEqual({ reply: "Ann" });
    expect(calls[1]!.messages).toHaveLength(3);
  });

  it("calls the model once for every message", async () => {
    const { llm, complete } = scriptedLLM(reply("Hello!"));
    await sendMessage([], "Hi", llm);
    expect(complete).toHaveBeenCalledTimes(1);
  });
});
