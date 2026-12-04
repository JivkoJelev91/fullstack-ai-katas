import { describe, expect, it, vi } from "vitest";
import { askOnce } from "../../src/ai-production/task3/task3";

describe("AIOPS-003", () => {
  it("shares one call, and calls again later", async () => {
    const ask = vi.fn(async (_question: string) => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      return "5 days";
    });
    const running = new Map<string, Promise<string>>();
    expect(await Promise.all([askOnce("How long?", running, ask), askOnce("How long?", running, ask)])).toEqual(["5 days", "5 days"]);
    expect(ask, "two questions at once need one call").toHaveBeenCalledTimes(1);
    await askOnce("How long?", running, ask);
    expect(ask, "a later question needs a new call").toHaveBeenCalledTimes(2);
  });

  const slowAsk = () => vi.fn(async (question: string) => {
    await new Promise((resolve) => setTimeout(resolve, 10));
    return "answer to " + question;
  });

  it("makes one call for 5 users", async () => {
    const ask = slowAsk(), running = new Map<string, Promise<string>>();
    const answers = await Promise.all(Array.from({ length: 5 }, () => askOnce("a", running, ask)));
    expect(answers).toEqual(Array(5).fill("answer to a"));
    expect(ask).toHaveBeenCalledTimes(1);
  });

  it("makes a call for every different question", async () => {
    const ask = slowAsk(), running = new Map<string, Promise<string>>();
    expect(await Promise.all([askOnce("a", running, ask), askOnce("b", running, ask)])).toEqual(["answer to a", "answer to b"]);
    expect(ask).toHaveBeenCalledTimes(2);
  });

  it("removes the question when the answer is ready", async () => {
    const running = new Map<string, Promise<string>>();
    const answer = askOnce("a", running, slowAsk());
    answer.catch(() => {});
    expect([...running.keys()], "while it runs").toEqual(["a"]);
    await answer;
    expect([...running.keys()], "when it is ready").toEqual([]);
  });

  it("waits for a promise that is already in running", async () => {
    const ask = slowAsk();
    expect(await askOnce("a", new Map([["a", Promise.resolve("ready")]]), ask)).toBe("ready");
    expect(ask).not.toHaveBeenCalled();
  });
});
