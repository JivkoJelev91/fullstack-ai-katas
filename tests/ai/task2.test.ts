import { describe, expect, it } from "vitest";
import { withTimeout } from "../../src/ai/task2/task2";

describe("AI-002", () => {
  it("returns an answer that is fast enough", async () => {
    const answer = new Promise<string>((resolve) => setTimeout(() => resolve("Hi"), 1));
    expect(await withTimeout(answer, 50)).toBe("Hi");
  });

  it("throws when the answer never comes", async () => {
    await expect(withTimeout(new Promise<string>(() => {}), 50)).rejects.toThrow("Too slow");
  });

  const after = (ms: number, text: string) => new Promise<string>((resolve) => setTimeout(() => resolve(text), ms));

  it.each([
    [0, 100, "Hi"],
    [10, 100, "Hello"],
    [200, 20, "Too slow"],
    [100, 10, "Too slow"],
  ])("an answer after %d ms, the limit is %d ms → %s", async (time, limit, expected) => {
    expect(await withTimeout(after(time, expected), limit).catch((error: Error) => error.message + "!")).toBe(expected === "Too slow" ? "Too slow!" : expected);
  });

  it("throws the answer's own error when it fails in time", async () => {
    const failing = new Promise<string>((_resolve, reject) => setTimeout(() => reject(new Error("Down")), 1));
    await expect(withTimeout(failing, 50)).rejects.toThrow("Down");
  });

  it("does not wait for the limit when the answer is ready", async () => {
    const start = Date.now();
    await withTimeout(Promise.resolve("Hi"), 1000);
    expect(Date.now() - start).toBeLessThan(500);
  });
});
