// The fake model of the examples. Used by ./try.ts and tests/agents/task8.test.ts. You don't write code here.
import type { LLMClient } from "../../ai/shared/llm";

const subagents: Record<string, () => Promise<string>> = {
  "Find a flight": async () => "Friday 18:00, 90 euro",
  "Find a hotel": async () => "Hotel Roma, 80 euro",
  "Find a slow train": () => new Promise((done) => setTimeout(() => done("Train at 9:00"), 50)),
  "Find a museum": async () => {
    throw new Error("no internet");
  },
  "Find a parking": async () => {
    throw new Error("page not found");
  },
};

/** Answers one user message that is a task; anything else → "the model got: ...". */
export const llm: LLMClient = {
  async complete({ messages }) {
    const text = (await subagents[messages[0]?.content ?? ""]?.()) ?? `the model got: ${JSON.stringify(messages)}`;
    return { text, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
  },
};
