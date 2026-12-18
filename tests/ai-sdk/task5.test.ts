import { describe, expect, it } from "vitest";
import { chat, type Turn } from "../../src/ai-sdk/task5/task5";
import { sdkModel, text } from "../support/mock-ai-sdk";

/** The prompt as the provider gets it: the system message, then every message. */
const sent = (role: "system" | "user" | "assistant", content: string) =>
  role === "system" ? { role, content } : { role, content: [{ type: "text", text: content }] };

describe("SDK-005", () => {
  it("sends the instructions, the history and the question", async () => {
    const model = sdkModel(text("A city bike is 400 euros."));
    const history: Turn[] = [
      { from: "me", text: "Do you sell bikes?" },
      { from: "bot", text: "Yes, city and mountain bikes." },
    ];
    expect(await chat(model, history, "How much is a city bike?")).toBe("A city bike is 400 euros.");
    expect(model.doGenerateCalls).toHaveLength(1);
    expect(model.doGenerateCalls[0]!.prompt).toEqual([
      sent("system", "You are a helpful bike shop assistant."),
      sent("user", "Do you sell bikes?"),
      sent("assistant", "Yes, city and mountain bikes."),
      sent("user", "How much is a city bike?"),
    ]);
  });

  it("sends only the question without history", async () => {
    const model = sdkModel(text("Hello!"));
    expect(await chat(model, [], "Hi")).toBe("Hello!");
    expect(model.doGenerateCalls[0]!.prompt).toEqual([sent("system", "You are a helpful bike shop assistant."), sent("user", "Hi")]);
  });

  it("keeps the order of a longer chat", async () => {
    const model = sdkModel(text("ok"));
    const history: Turn[] = [
      { from: "me", text: "1" },
      { from: "bot", text: "2" },
      { from: "me", text: "3" },
      { from: "bot", text: "4" },
    ];
    await chat(model, history, "5");
    const prompt = model.doGenerateCalls[0]!.prompt;
    expect(prompt.map((message) => message.role)).toEqual(["system", "user", "assistant", "user", "assistant", "user"]);
    expect(prompt.slice(1)).toEqual([sent("user", "1"), sent("assistant", "2"), sent("user", "3"), sent("assistant", "4"), sent("user", "5")]);
  });

  it("works when the bot spoke first", async () => {
    const model = sdkModel(text("ok"));
    await chat(model, [{ from: "bot", text: "Welcome!" }], "Thanks");
    expect(model.doGenerateCalls[0]!.prompt.slice(1)).toEqual([sent("assistant", "Welcome!"), sent("user", "Thanks")]);
  });

  it("doesn't change the history", async () => {
    const history: Turn[] = [{ from: "me", text: "a" }];
    await chat(sdkModel(text("ok")), history, "b");
    expect(history).toEqual([{ from: "me", text: "a" }]);
  });
});
