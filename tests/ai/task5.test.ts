import { describe, expect, it } from "vitest";
import { askAny } from "../../src/ai/task5/task5";
import { reply, scriptedLLM } from "../support/mock-llm";

describe("AI-005", () => {
  it("asks only the first model when it works", async () => {
    const second = scriptedLLM(reply("Hello"));
    expect(await askAny("Why?", [scriptedLLM(reply("Hi")).llm, second.llm])).toBe("Hi");
    expect(second.complete).not.toHaveBeenCalled();
  });

  it("asks the second when the first throws", async () => {
    expect(await askAny("How?", [scriptedLLM(new Error("A")).llm, scriptedLLM(reply("Hello")).llm])).toBe("Hello");
  });

  it("throws the last error when all throw", async () => {
    await expect(askAny("When?", [scriptedLLM(new Error("A")).llm, scriptedLLM(new Error("B")).llm])).rejects.toThrow("B");
  });

  const down = () => scriptedLLM(new Error("down")).llm;

  it("can use the third model", async () => {
    expect(await askAny("Why?", [down(), down(), scriptedLLM(reply("Third")).llm])).toBe("Third");
  });

  it("works with one model", async () => {
    expect(await askAny("Why?", [scriptedLLM(reply("Only")).llm])).toBe("Only");
  });

  it("sends the same question to the next model", async () => {
    const second = scriptedLLM(reply("Hi"));
    await askAny("How?", [down(), second.llm]);
    expect(second.calls[0]!.messages).toEqual([{ role: "user", content: "How?" }]);
  });

  it("asks every model once when all are down", async () => {
    const models = [scriptedLLM(new Error("A")), scriptedLLM(new Error("B")), scriptedLLM(new Error("C"))];
    await expect(askAny("Why?", models.map((model) => model.llm))).rejects.toThrow("C");
    expect(models.map((model) => model.complete.mock.calls.length)).toEqual([1, 1, 1]);
  });
});
