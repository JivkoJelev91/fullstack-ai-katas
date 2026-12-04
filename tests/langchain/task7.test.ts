import { Command } from "@langchain/langgraph";
import { describe, expect, it } from "vitest";
import { graph } from "../../src/langchain/task7/task7";

describe("LC-007", () => {
  it.each([
    ["yes", "paid"],
    ["no", "rejected"],
  ])("asks, gets the answer %s → %s", async (answer, result) => {
    const thread = { configurable: { thread_id: answer } };
    await graph.invoke({ amount: 120 }, thread);
    const waiting = await graph.getState(thread);
    expect(waiting.tasks[0]?.interrupts[0]?.value, "the question").toBe("Pay 120?");
    expect(await graph.invoke(new Command({ resume: answer }), thread)).toEqual({ amount: 120, result });
  }, 20_000);

  it.each([
    [5, "yes", "paid"],
    [99, "no", "rejected"],
    [10, "maybe", "rejected"],
  ])("Pay %d? %s → %s", async (amount, answer, result) => {
    const thread = { configurable: { thread_id: "more " + amount } };
    await graph.invoke({ amount }, thread);
    expect((await graph.getState(thread)).tasks[0]?.interrupts[0]?.value).toBe("Pay " + amount + "?");
    expect(await graph.invoke(new Command({ resume: answer }), thread)).toEqual({ amount, result });
  }, 20_000);

  it("has no result while it waits", async () => {
    const thread = { configurable: { thread_id: "waiting" } };
    await graph.invoke({ amount: 7 }, thread);
    const state = await graph.getState(thread);
    expect(state.next).toEqual(["approve"]);
    expect(state.values.result).toBeUndefined();
  }, 20_000);
});
