import { describe, expect, it } from "vitest";
import { askAll } from "../../src/ai-basics/task26/task26";

// Tests 1-3 are the examples in task26.md, with the same data. Every test checks only what askAll returns or throws.
// npm run test:basics:26 1 runs only test 1; npm run try:basics:26 1 runs the same call without the tests.

/** A fake model. answers: question → [answer or Error, ms]. max: the most requests at once. lastSend: after this many ms a new question is too late. */
function makeAsk(answers: Record<string, [answer: string | Error, ms: number]>, max: number, lastSend = Infinity) {
  let running = 0;
  let start: number | undefined;
  return async function model(question: string): Promise<string> {
    start ??= Date.now();
    if (running >= max) throw new Error("429 Too Many Requests");
    if (Date.now() - start > lastSend) throw new Error("Too slow");
    running++;
    const [answer, ms] = answers[question] ?? [new Error(`Unknown question: ${question}`), 0];
    await new Promise((resolve) => setTimeout(resolve, ms));
    running--;
    if (answer instanceof Error) throw answer;
    return answer;
  };
}

describe("BASIC-026", () => {
  it("1. Example 1: 4 capitals, limit = 3", async () => {
    const result = await askAll(
      makeAsk({ "Capital of Japan?": ["Tokyo", 60], "Capital of Egypt?": ["Cairo", 40], "Capital of Cuba?": ["Havana", 20], "Capital of Norway?": ["Oslo", 20] }, 3),
      ["Capital of Japan?", "Capital of Egypt?", "Capital of Cuba?", "Capital of Norway?"],
      3,
    );
    expect(result).toEqual(["Tokyo", "Cairo", "Havana", "Oslo"]);
  });

  it("2. Example 2: 4 other capitals, France is slow, limit = 2", async () => {
    const result = await askAll(
      makeAsk({ "Capital of France?": ["Paris", 400], "Capital of Italy?": ["Rome", 20], "Capital of Spain?": ["Madrid", 20], "Capital of Greece?": ["Athens", 20] }, 2, 300),
      ["Capital of France?", "Capital of Italy?", "Capital of Spain?", "Capital of Greece?"],
      2,
    );
    expect(result).toEqual(["Paris", "Rome", "Madrid", "Athens"]);
  });

  it("3. Example 3: one request throws, limit = 2 → throws Error(\"500 Server Error\")", async () => {
    const result = askAll(
      makeAsk({ "Capital of Peru?": ["Lima", 20], "Capital of Chile?": [new Error("500 Server Error"), 0] }, 2),
      ["Capital of Peru?", "Capital of Chile?"],
      2,
    );
    await expect(result).rejects.toThrow(new Error("500 Server Error"));
  });
});
