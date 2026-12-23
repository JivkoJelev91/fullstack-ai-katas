import { describe, expect, it } from "vitest";
import type { ChatMessage } from "../../src/ai/shared/llm";
import { compact } from "../../src/ai-basics/task14/task14";
import { reply, scriptedLLM, whenGets } from "../support/mock-llm";

// The tests check only what compact returns. The fake model answers only to the right message;
// any other message → it answers "the model got: ...", so a wrong message shows up in the summary.
const messages: ChatMessage[] = [
  { role: "user", content: "I am Ana" },
  { role: "assistant", content: "Hi Ana" },
  { role: "user", content: "Who am I?" },
];
const user = (content: string) => ({ messages: [{ role: "user" as const, content }] });

describe("BASIC-014", () => {
  it("1. Example 1: keep = 1", async () => {
    const { llm } = scriptedLLM(whenGets(user("user: I am Ana\nassistant: Hi Ana"), "The user is Ana."));
    expect(await compact(messages, 1, llm)).toEqual([
      { role: "user", content: "Summary: The user is Ana." },
      { role: "user", content: "Who am I?" },
    ]);
  });

  it("2. Example 2: keep = 2", async () => {
    const { llm } = scriptedLLM(whenGets(user("user: I am Ana"), "Ana said hi."));
    expect(await compact(messages, 2, llm)).toEqual([{ role: "user", content: "Summary: Ana said hi." }, ...messages.slice(1)]);
  });

  it("3. Example 3: not more than keep", async () => {
    const { llm } = scriptedLLM(reply("The user is Ana."));
    expect(await compact(messages, 3, llm)).toEqual(messages);
  });

  it("4. Example 4: no messages", async () => {
    expect(await compact([], 1, scriptedLLM(reply("The user is Ana.")).llm)).toEqual([]);
  });

  it.each([
    [5, 4],
    [6, 100],
  ])("%d. returns the messages when keep is %d", async (_n, keep) => {
    const { llm } = scriptedLLM(reply("x"));
    expect(await compact(messages, keep, llm)).toEqual(messages);
  });
});
