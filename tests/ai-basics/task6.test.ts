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

  it.each([
    [["Hi"], ["Hi"]],
    [["a", "b", "c", "d"], ["a", "ab", "abc", "abcd"]],
    [["one ", "two"], ["one ", "one two"]],
    [["a", "", "b"], ["a", "a", "ab"]],
  ])("pieces %j → the calls %j", async (pieces, expected) => {
    const shown: string[] = [];
    expect(await collectStream(stream(...pieces), (text) => shown.push(text))).toBe(pieces.join(""));
    expect(shown).toEqual(expected);
  });

  it("calls onText after every piece, before the next one arrives", async () => {
    const order: string[] = [];
    async function* watched() {
      for (const piece of ["a", "b"]) {
        order.push("piece " + piece);
        yield piece;
      }
    }
    await collectStream(watched(), (text) => order.push("onText " + text));
    expect(order).toEqual(["piece a", "onText a", "piece b", "onText ab"]);
  });
});
