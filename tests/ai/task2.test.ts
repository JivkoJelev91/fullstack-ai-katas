import { describe, expect, it } from "vitest";
import { withTimeout } from "../../src/ai/task2/task2";

// Tests 1-4 are the examples in task2.md, with the same data. Every test checks only what withTimeout returns or throws.
// npm run test:ai:2 4 runs only test 4; npm run try:ai:2 4 runs the same call without the tests.
describe("AI-002", () => {
  it("1. Example 1: text = \"Hi\", answerAfterMs = 1, ms = 1000 → \"Hi\"", async () => {
    expect(await withTimeout("Hi", 1, 1000)).toBe("Hi");
  });

  it("2. Example 2: text = \"Hello\", answerAfterMs = null, ms = 50 → throws Error(\"Too slow\")", async () => {
    await expect(withTimeout("Hello", null, 50)).rejects.toThrow(new Error("Too slow"));
  });

  it("3. Example 3: text = \"Bye\", answerAfterMs = 100, ms = 20 → throws Error(\"Too slow\")", async () => {
    await expect(withTimeout("Bye", 100, 20)).rejects.toThrow(new Error("Too slow"));
  });

  it("4. Example 4: text = \"Ok\", answerAfterMs = 10, ms = 100 → \"Ok\"", async () => {
    expect(await withTimeout("Ok", 10, 100)).toBe("Ok");
  });
});
