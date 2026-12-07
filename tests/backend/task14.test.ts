import { describe, expect, it } from "vitest";
import { ask } from "../../src/backend/task14/task14";
import { reply, scriptedLLM } from "../support/mock-llm";

describe("BACKEND-014", () => {
  it("answers until the budget is used up", async () => {
    const { llm, complete } = scriptedLLM(reply("Hello!", { usage: { inputTokens: 1, outputTokens: 2 } }));
    const spent = new Map<string, number>();
    expect(await ask("ann", "Hi", llm, spent, 5)).toBe("Hello!");
    expect(spent.get("ann"), "after the 1st call").toBe(3);
    expect(await ask("ann", "Hi", llm, spent, 5)).toBe("Hello!");
    expect(spent.get("ann"), "after the 2nd call").toBe(6);
    await expect(ask("ann", "Hi", llm, spent, 5), "the 3rd call must throw").rejects.toThrow();
    expect(complete, "the 3rd call must not reach the model").toHaveBeenCalledTimes(2);
  });

  const hello = () => scriptedLLM(reply("Hello!", { usage: { inputTokens: 1, outputTokens: 2 } }));

  it.each([
    ["nothing", undefined, 5, true],
    ["4 of 5", 4, 5, true],
    ["exactly the budget", 5, 5, false],
    ["more than the budget", 6, 5, false],
  ] as const)("a user who has spent %s", async (_name, before, budget, allowed) => {
    const { llm, complete } = hello();
    const spent = new Map<string, number>(before === undefined ? [] : [["ann", before]]);
    const result = await ask("ann", "Hi", llm, spent, budget).catch(() => "error");
    expect(result).toBe(allowed ? "Hello!" : "error");
    expect(complete).toHaveBeenCalledTimes(allowed ? 1 : 0);
    expect(await ask("eve", "Hi", llm, spent, budget), "another user can still ask").toBe("Hello!");
  });

  it("counts every user separately", async () => {
    const spent = new Map<string, number>();
    const { llm } = hello();
    await ask("ann", "Hi", llm, spent, 5);
    await ask("bob", "Hi", llm, spent, 5);
    expect([...spent]).toEqual([["ann", 3], ["bob", 3]]);
  });

  it("sends the question to the model", async () => {
    const { llm, calls } = hello();
    await ask("ann", "What is RAG?", llm, new Map(), 5);
    expect(calls[0]!.messages).toEqual([{ role: "user", content: "What is RAG?" }]);
  });

  it("does not change what the user spent when the call is refused", async () => {
    const { llm } = hello();
    const spent = new Map<string, number>([["ann", 4]]);
    expect(await ask("ann", "Hi", llm, spent, 5), "4 of 5: allowed").toBe("Hello!");
    await expect(ask("ann", "Hi", llm, spent, 5), "7 of 5: refused").rejects.toThrow();
    expect(spent.get("ann")).toBe(7);
  });

  it("uses costOf with the tokens of the answer", async () => {
    const { llm } = scriptedLLM(reply("Hello!", { usage: { inputTokens: 10, outputTokens: 5 } }));
    const spent = new Map<string, number>([["ann", 1]]);
    await ask("ann", "Hi", llm, spent, 100);
    expect(spent.get("ann")).toBe(16);
  });
});
