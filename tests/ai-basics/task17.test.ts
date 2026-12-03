import { describe, expect, it } from "vitest";
import { judge } from "../../src/ai-basics/task17/task17";
import { reply, scriptedLLM } from "../support/mock-llm";

describe("BASIC-017", () => {
  it("reads PASS", async () => {
    const { llm } = scriptedLLM(reply("PASS"));
    expect(await judge("Thank you!", "Be polite", llm)).toEqual({ passed: true, reason: "" });
  });

  it("reads FAIL with a reason", async () => {
    const { llm } = scriptedLLM(reply("\nFAIL: It is rude.\n"));
    expect(await judge("Go away", "Be polite", llm)).toEqual({ passed: false, reason: "It is rude." });
  });

  it("sends the answer and the rule", async () => {
    const { llm, calls } = scriptedLLM(reply("PASS"));
    await judge("Thank you!", "Be polite", llm);
    expect(calls).toHaveLength(1);
    expect(calls[0]!.messages).toHaveLength(1);
    expect(calls[0]!.messages[0]!.content).toContain("Thank you!");
    expect(calls[0]!.messages[0]!.content).toContain("Be polite");
  });

  it("throws for any other text", async () => {
    const { llm, complete } = scriptedLLM(reply("Looks good to me"));
    await expect(judge("Thank you!", "Be polite", llm)).rejects.toThrow();
    expect(complete).toHaveBeenCalledTimes(1);
  });
});
