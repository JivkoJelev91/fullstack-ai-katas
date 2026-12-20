import { describe, expect, it } from "vitest";
import { triage } from "../../src/ai/task1/task1";
import { reply, scriptedLLM } from "../support/mock-llm";

describe("AI-001", () => {
  it.each([
    ["free", "urgent", "The site is down!", { priority: "high", human: false }],
    ["free", "low", "Can I change my name?", { priority: "low", human: false }],
    ["paid", "urgent", "We lost all our data!", { priority: "urgent", human: true }],
    ["paid", "high", "I can't log in", { priority: "high", human: true }],
    ["paid", "low", "Do you have a dark mode?", { priority: "low", human: false }],
  ] as const)("plan %s, the model says %s, question %s", async (plan, priority, question, expected) => {
    expect(await triage(question, plan, scriptedLLM(reply(JSON.stringify({ priority }))).llm)).toEqual(expected);
  });

  it.each([
    ["free", "high", { priority: "high", human: false }],
    ["paid", "medium", { priority: "medium", human: false }],
  ] as const)("plan %s, the model says %s", async (plan, priority, expected) => {
    expect(await triage("Help!", plan, scriptedLLM(reply(JSON.stringify({ priority }))).llm)).toEqual(expected);
  });

  it("sends the question to the model", async () => {
    const { llm, calls } = scriptedLLM(reply('{"priority":"low"}'));
    await triage("Where is my order?", "free", llm);
    expect(calls.map((call) => call.messages)).toEqual([[{ role: "user", content: "Where is my order?" }]]);
  });

  it("calls the model once", async () => {
    const { llm, complete } = scriptedLLM(reply('{"priority":"high"}'));
    await triage("Help!", "paid", llm);
    expect(complete).toHaveBeenCalledTimes(1);
  });
});
