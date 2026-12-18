import { describe, expect, it } from "vitest";
import { LLMProviderError, type CompletionRequest } from "../../src/ai/shared/llm";
import { answerQuestion } from "../../src/real-work/shop-assistant/assistant";
import { completeReliably } from "../../src/real-work/shop-assistant/llm-client";
import { reply, scriptedLLM } from "../support/mock-llm";

const request: CompletionRequest = { model: "claude-haiku-5-5", maxTokens: 300, messages: [{ role: "user", content: "How many days do I have to return an item?" }] };
const overloaded = () => new LLMProviderError("Overloaded", 529);

const run = (llm: Parameters<typeof completeReliably>[0], backupModel?: string) => {
  const waits: number[] = [];
  const result = completeReliably(llm, request, { retries: 2, wait: async (ms) => void waits.push(ms), ...(backupModel ? { backupModel } : {}) });
  return { result, waits };
};

describe("WORK-005", () => {
  it("retries a 529 like a 503", async () => {
    const { llm, calls } = scriptedLLM(overloaded(), reply("ok"));
    const { result, waits } = run(llm);
    expect((await result).text).toBe("ok");
    expect(calls).toHaveLength(2);
    expect(waits).toEqual([500]);
  });

  it("uses the backup model once after all retries fail", async () => {
    const { llm, calls } = scriptedLLM(overloaded(), overloaded(), overloaded(), reply("You have 30 days."));
    const { result, waits } = run(llm, "claude-sonnet-5-5");
    expect((await result).text).toBe("You have 30 days.");
    expect(calls.map((c) => c.model)).toEqual(["claude-haiku-5-5", "claude-haiku-5-5", "claude-haiku-5-5", "claude-sonnet-5-5"]);
    expect(calls[3]!.messages).toEqual(request.messages);
    expect(waits).toEqual([500, 1000]);
  });

  it("throws the backup model's error when it fails too", async () => {
    const { llm, calls } = scriptedLLM(overloaded(), overloaded(), overloaded(), new LLMProviderError("Down", 503));
    await expect(run(llm, "claude-sonnet-5-5").result).rejects.toMatchObject({ status: 503 });
    expect(calls).toHaveLength(4);
  });

  it("without a backup model throws the last error", async () => {
    const { llm, calls } = scriptedLLM(overloaded());
    await expect(run(llm).result).rejects.toMatchObject({ status: 529 });
    expect(calls).toHaveLength(3);
  });

  it.each([
    ["a 400", new LLMProviderError("Bad request", 400)],
    ["an error that is not from the provider", new Error("bug")],
  ])("still works: %s is thrown at once, without the backup model", async (_, error) => {
    const { llm, calls } = scriptedLLM(error);
    await expect(run(llm, "claude-sonnet-5-5").result).rejects.toBe(error);
    expect(calls).toHaveLength(1);
  });

  it("answerQuestion falls back to claude-sonnet-5-5", async () => {
    const { llm, calls } = scriptedLLM(overloaded(), overloaded(), overloaded(), reply("You have 30 days."));
    // the waits of answerQuestion are real (500 + 1000 ms): this test has the time for them
    expect((await answerQuestion("How many days do I have to return an item?", llm)).answer).toBe("You have 30 days.");
    expect(calls.at(-1)!.model).toBe("claude-sonnet-5-5");
  }, 5000);
});
