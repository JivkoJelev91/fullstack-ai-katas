// The fake model of the examples. Used by ./try.ts and tests/agents/task7.test.ts. You don't write code here.
import type { LLMClient } from "../../ai/shared/llm";

export const question = "Plan a weekend in Rome";

const subagents: Record<string, () => Promise<string>> = {
  "Find a flight": async () => "Friday 18:00, 90 euro",
  "Find a hotel": async () => "Hotel Roma, 80 euro",
  "Find a slow train": () => new Promise((done) => setTimeout(() => done("Train at 9:00"), 50)),
  "Find a museum": async () => {
    throw new Error("no internet");
  },
};

// What the main agent must get → what it answers.
const main: Record<string, string> = {
  [`${question}\n\nFind a flight: Friday 18:00, 90 euro\nFind a hotel: Hotel Roma, 80 euro`]: "Fly on Friday and stay at Hotel Roma.",
  [`${question}\n\nFind a hotel: Hotel Roma, 80 euro`]: "Stay at Hotel Roma.",
  [`${question}\n\nFind a flight: Friday 18:00, 90 euro\nFind a museum: failed: no internet\nFind a hotel: Hotel Roma, 80 euro`]:
    "Fly on Friday, stay at Hotel Roma. I found no museum.",
  [`${question}\n\nFind a slow train: Train at 9:00\nFind a hotel: Hotel Roma, 80 euro`]: "Take the train at 9:00 and stay at Hotel Roma.",
};

/** Answers only one user message that is a task or the main agent's text; anything else → "the model got: ...". */
export const llm: LLMClient = {
  async complete({ messages }) {
    const [message] = messages;
    const content = messages.length === 1 && message?.role === "user" ? message.content : "";
    const text = (await subagents[content]?.()) ?? main[content] ?? `the model got: ${JSON.stringify(messages)}`;
    return { text, usage: { inputTokens: 100, outputTokens: 20 }, stopReason: "end" };
  },
};
