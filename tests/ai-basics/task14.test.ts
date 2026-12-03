import { describe, expect, it } from "vitest";
import type { ChatMessage } from "../../src/ai/shared/llm";
import { compact } from "../../src/ai-basics/task14/task14";
import { reply, scriptedLLM } from "../support/mock-llm";

const messages: ChatMessage[] = [
  { role: "user", content: "I am Ana" },
  { role: "assistant", content: "Hi Ana" },
  { role: "user", content: "Who am I?" },
];

describe("BASIC-014", () => {
  it("replaces the older messages with a summary", async () => {
    const { llm } = scriptedLLM(reply("The user is Ana."));
    expect(await compact(messages, 1, llm)).toEqual([
      { role: "user", content: "Summary: The user is Ana." },
      { role: "user", content: "Who am I?" },
    ]);
  });

  it("sends only the older messages to the model", async () => {
    const { llm, calls } = scriptedLLM(reply("The user is Ana."));
    await compact(messages, 1, llm);
    expect(calls[0]!.messages).toEqual([{ role: "user", content: "user: I am Ana\nassistant: Hi Ana" }]);
  });

  it("does nothing when there are not too many messages", async () => {
    const { llm, complete } = scriptedLLM(reply("The user is Ana."));
    expect(await compact(messages, 3, llm)).toEqual(messages);
    expect(complete).not.toHaveBeenCalled();
  });
});
