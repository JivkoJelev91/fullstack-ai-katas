import { describe, expect, it } from "vitest";
import { ask } from "../../src/backend/task14/task14";
import { reply, scriptedLLM } from "../support/mock-llm";

// Tests 1-5 are the examples in task14.md, with the same data. Every test checks only what ask returns or that it throws.
// The fake model answers "Hello!" and every answer costs 3 cents, unless the test says otherwise.
// npm run test:backend:14 4 runs only test 4; npm run try:backend:14 4 runs the same calls without the tests.
const hello = () => scriptedLLM(reply("Hello!", { usage: { inputTokens: 1, outputTokens: 2 } }));

// ask must throw its own Error; the starter's "Not implemented" does not count.
async function expectRefused(call: Promise<string>, message = "must throw an Error") {
  const error = await call.catch((e: unknown) => e);
  expect(error, message).toBeInstanceOf(Error);
  expect((error as Error).message, "the starter's error does not count").not.toMatch(/^Not implemented/);
}

describe("BACKEND-014", () => {
  it("1. Example 1: ann has spent 1 of 5", async () => {
    const { llm } = hello();
    expect(await ask("ann", "Hi", llm, new Map([["ann", 1]]), 5)).toBe("Hello!");
  });

  it("2. Example 2: ann has spent 4 of 5", async () => {
    const { llm } = hello();
    expect(await ask("ann", "Hi", llm, new Map([["ann", 4]]), 5)).toBe("Hello!");
  });

  it("3. Example 3: ann has spent 5 of 5", async () => {
    const { llm, complete } = hello();
    await expectRefused(ask("ann", "Hi", llm, new Map([["ann", 5]]), 5));
    expect(complete, "5 is the budget, so the model is not called").toHaveBeenCalledTimes(0);
  });

  it("4. Example 4: ann asks 3 times with the same spent", async () => {
    const { llm, complete } = hello();
    const spent = new Map([["ann", 1]]);
    expect(await ask("ann", "Hi", llm, spent, 5), "1st call: 1 of 5").toBe("Hello!");
    expect(await ask("ann", "Hi", llm, spent, 5), "2nd call: the 1st call saved 1 + 3 = 4, and 4 < 5").toBe("Hello!");
    await expectRefused(ask("ann", "Hi", llm, spent, 5), "3rd call: the 2nd call saved 4 + 3 = 7, and 7 ≥ 5");
    expect(complete, "the 3rd call does not reach the model").toHaveBeenCalledTimes(2);
  });

  it("5. Example 5: bob is not in spent", async () => {
    const { llm } = hello();
    expect(await ask("bob", "Hi", llm, new Map([["ann", 5]]), 5)).toBe("Hello!");
  });

  it("6. ann has spent more than the budget", async () => {
    const { llm, complete } = hello();
    await expectRefused(ask("ann", "Hi", llm, new Map([["ann", 6]]), 5));
    expect(complete, "6 is more than the budget, so the model is not called").toHaveBeenCalledTimes(0);
  });

  it("7. returns the model's text", async () => {
    const { llm } = scriptedLLM(reply("RAG means search, then answer.", { usage: { inputTokens: 1, outputTokens: 2 } }));
    expect(await ask("ann", "What is RAG?", llm, new Map([["ann", 1]]), 5)).toBe("RAG means search, then answer.");
  });

  it("8. ann has spent 0 so far and asks 3 times", async () => {
    const { llm } = hello();
    const spent = new Map([["ann", 0]]);
    expect(await ask("ann", "Hi", llm, spent, 5), "1st call: 0 of 5").toBe("Hello!");
    expect(await ask("ann", "Hi", llm, spent, 5), "2nd call: the 1st call saved 0 + 3 = 3, and 3 < 5").toBe("Hello!");
    await expectRefused(ask("ann", "Hi", llm, spent, 5), "3rd call: the 2nd call saved 3 + 3 = 6, and 6 ≥ 5");
  });

  it("9. bob is not in spent and asks 3 times", async () => {
    const { llm } = hello();
    const spent = new Map([["ann", 5]]);
    expect(await ask("bob", "Hi", llm, spent, 5), "1st call: bob has spent 0").toBe("Hello!");
    expect(await ask("bob", "Hi", llm, spent, 5), "2nd call: the 1st call saved 0 + 3 = 3, and 3 < 5").toBe("Hello!");
    await expectRefused(ask("bob", "Hi", llm, spent, 5), "3rd call: the 2nd call saved 3 + 3 = 6, and 6 ≥ 5");
  });

  it("10. ann and bob ask in turns with the same spent", async () => {
    const { llm } = hello();
    const spent = new Map([["ann", 1], ["bob", 2]]);
    expect(await ask("ann", "Hi", llm, spent, 5), "ann: 1 of 5, saves 4").toBe("Hello!");
    expect(await ask("bob", "Hi", llm, spent, 5), "bob: 2 of 5, saves 5").toBe("Hello!");
    expect(await ask("ann", "Hi", llm, spent, 5), "ann: 4 of 5, saves 7").toBe("Hello!");
    await expectRefused(ask("bob", "Hi", llm, spent, 5), "bob: 5 of 5");
  });

  it("11. adds costOf(answer), so a longer answer costs more", async () => {
    // A real model's answer has more tokens (task14.md, "With a real model"). This one has 2 + 3 tokens,
    // so costOf = 5: after the 1st call ann → 1 + 5 = 6, which is more than the budget.
    const { llm } = scriptedLLM(reply("Hello!", { usage: { inputTokens: 2, outputTokens: 3 } }));
    const spent = new Map([["ann", 1]]);
    expect(await ask("ann", "Hi", llm, spent, 5), "1st call: 1 of 5").toBe("Hello!");
    await expectRefused(ask("ann", "Hi", llm, spent, 5), "2nd call: 6 of 5");
  });

  it("12. edge case: budget 0 refuses even a user who has spent nothing", async () => {
    const { llm, complete } = hello();
    // ann is not in spent, so she has spent 0, and 0 is "budget or more" when the budget is 0.
    await expectRefused(ask("ann", "Hi", llm, new Map([["bob", 1]]), 0));
    expect(complete, "the model is not called").toHaveBeenCalledTimes(0);
  });
});
