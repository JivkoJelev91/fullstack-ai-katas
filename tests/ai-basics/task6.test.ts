import { describe, expect, it } from "vitest";
import { collectStream } from "../../src/ai-basics/task6/task6";

async function* stream(...pieces: string[]) {
  for (const piece of pieces) yield piece;
}

describe("BASIC-006", () => {
  it("returns the whole text", async () => {
    expect(await collectStream(stream("Hel", "lo", "!"), () => {})).toBe("Hello!");
  });

  it("calls onText with all the text so far", async () => {
    const shown: string[] = [];
    await collectStream(stream("Hel", "lo", "!"), (text) => shown.push(text));
    expect(shown).toEqual(["Hel", "Hello", "Hello!"]);
  });

  it("returns an empty text when there are no pieces", async () => {
    const shown: string[] = [];
    expect(await collectStream(stream(), (text) => shown.push(text))).toBe("");
    expect(shown).toEqual([]);
  });
});
