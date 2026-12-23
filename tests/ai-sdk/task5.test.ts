import { describe, expect, it } from "vitest";
import { INSTRUCTIONS, chat } from "../../src/ai-sdk/task5/task5";
import { sdkModel, text, whenPrompt } from "../support/mock-ai-sdk";

// Tests 1-3 are the examples in task5.md, with the same data. Every test checks only what chat returns.
// The fake model answers only when it gets exactly these messages; otherwise it answers "the model got: [...]".
const answersFor = (messages: Array<[role: string, content: string]>, answer: string) =>
  sdkModel(whenPrompt([{ role: "system", content: INSTRUCTIONS }, ...messages.map(([role, content]) => ({ role, content }))], text(answer)));

describe("SDK-005", () => {
  it("1. Example 1: a chat about bikes → \"A city bike is 400 euros.\"", async () => {
    const model = answersFor(
      [["user", "Do you sell bikes?"], ["assistant", "Yes, city and mountain bikes."], ["user", "How much is a city bike?"]],
      "A city bike is 400 euros.",
    );
    const history = [
      { from: "me" as const, text: "Do you sell bikes?" },
      { from: "bot" as const, text: "Yes, city and mountain bikes." },
    ];
    expect(await chat(model, history, "How much is a city bike?")).toBe("A city bike is 400 euros.");
  });

  it("2. Example 2: no history, \"Hi\" → \"Hello!\"", async () => {
    expect(await chat(answersFor([["user", "Hi"]], "Hello!"), [], "Hi")).toBe("Hello!");
  });

  it("3. Example 3: the bot spoke first → \"You're welcome.\"", async () => {
    const model = answersFor([["assistant", "Welcome to the shop!"], ["user", "Thanks"]], "You're welcome.");
    expect(await chat(model, [{ from: "bot", text: "Welcome to the shop!" }], "Thanks")).toBe("You're welcome.");
  });
});
