import { describe, expect, it } from "vitest";
import { judgeWrites } from "../../src/ai-basics/task17/judges";
import { judge } from "../../src/ai-basics/task17/task17";

// Tests 1-5 are the examples in task17.md, with the same data. Every test checks only what judge returns or throws.
// npm run test:basics:17 1 runs only test 1; npm run try:basics:17 1 runs the same call without the tests.

describe("BASIC-017", () => {
  it("1. Example 1: FAIL with a reason", async () => {
    expect(await judge("Go away", "Be polite", judgeWrites("Go away", "Be polite", "\nFAIL: It is rude.\n"))).toEqual({ passed: false, reason: "It is rude." });
  });

  it("2. Example 2: PASS with spaces around", async () => {
    expect(await judge("Thank you!", "Be polite", judgeWrites("Thank you!", "Be polite", "  PASS  "))).toEqual({ passed: true, reason: "" });
  });

  it("3. Example 3: only the first FAIL: is cut off", async () => {
    expect(await judge("Hi", "Keep it short", judgeWrites("Hi", "Keep it short", "FAIL: Too long: 5 lines"))).toEqual({ passed: false, reason: "Too long: 5 lines" });
  });

  it("4. Example 4: I think PASS → throws", async () => {
    await expect(judge("Hi", "Be polite", judgeWrites("Hi", "Be polite", "I think PASS"))).rejects.toThrow(/^The judge wrote: I think PASS$/);
  });

  it("5. Example 5: PASS because it is nice → throws", async () => {
    await expect(judge("Hi", "Be polite", judgeWrites("Hi", "Be polite", " PASS because it is nice "))).rejects.toThrow(/^The judge wrote: PASS because it is nice$/);
  });
});
