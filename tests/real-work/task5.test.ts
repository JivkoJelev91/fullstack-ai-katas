import { describe, expect, it } from "vitest";
import { askProvider, askShopWhen } from "../../src/real-work/examples";

// Tests 1-6 are the examples in task5.md, with the same data. Every test checks only what the code returns or throws.
// npm run test:work:5 1 runs only test 1; npm run try:work:5 1 runs the same call without the tests.

describe("WORK-005", () => {
  it("1. Example 1: 529 three times, then the backup model answers", async () => {
    expect(await askProvider({ "claude-haiku-5-5": [529, 529, 529], "claude-sonnet-5-5": ["You have 30 days."] }, "claude-sonnet-5-5")).toEqual("You have 30 days. (claude-sonnet-5-5, call 4, waits 500 + 1000 ms)");
  });

  it("2. Example 2: 529 once, then the main model answers", async () => {
    expect(await askProvider({ "claude-haiku-5-5": [529, "You have 30 days."], "claude-sonnet-5-5": ["the backup model was called"] }, "claude-sonnet-5-5")).toEqual("You have 30 days. (claude-haiku-5-5, call 2, waits 500 ms)");
  });

  it("3. Example 3: 529 every time, no backup model", async () => {
    await expect(askProvider({ "claude-haiku-5-5": [529] })).rejects.toMatchObject({ name: "LLMProviderError", message: "Overloaded (call 3, waits 500 + 1000 ms)", status: 529 });
  });

  it("4. Example 4: the backup model fails too", async () => {
    await expect(askProvider({ "claude-haiku-5-5": [529], "claude-sonnet-5-5": [503, "too late"] }, "claude-sonnet-5-5")).rejects.toMatchObject({ name: "LLMProviderError", message: "Unavailable (call 4, waits 500 + 1000 ms)", status: 503 });
  });

  it("5. Example 5: 529, then 400", async () => {
    await expect(askProvider({ "claude-haiku-5-5": [529, 400], "claude-sonnet-5-5": ["the backup model was called"] }, "claude-sonnet-5-5")).rejects.toMatchObject({ name: "LLMProviderError", message: "Bad request (call 2, waits 500 ms)", status: 400 });
  });

  it("6. Example 6: answerQuestion uses the backup model", async () => {
    expect(await askShopWhen({ "claude-haiku-5-5": [529], "claude-sonnet-5-5": ["You have 30 days."] })).toEqual("You have 30 days. (claude-sonnet-5-5, call 4)");
  }, 6000);
});
