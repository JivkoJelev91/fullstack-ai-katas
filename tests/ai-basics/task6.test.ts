import { describe, expect, it } from "vitest";
import { collectStream } from "../../src/ai-basics/task6/task6";

async function* stream(...pieces: string[]) {
  for (const piece of pieces) yield piece;
}

describe("BASIC-006", () => {
  it("Example 1: returns the text so far after every piece", async () => {
    expect(await collectStream(stream("Hel", "lo", "!"))).toEqual(["Hel", "Hello", "Hello!"]);
  });

  it("Example 2: an empty piece still gets its item", async () => {
    expect(await collectStream(stream("a", "", "b"))).toEqual(["a", "a", "ab"]);
  });

  it("Example 3: no pieces give an empty array", async () => {
    expect(await collectStream(stream())).toEqual([]);
  });

  it.each([
    [["Hi"], ["Hi"]],
    [["a", "b", "c", "d"], ["a", "ab", "abc", "abcd"]],
    [["one ", "two"], ["one ", "one two"]],
  ])("pieces %j → %j", async (pieces, expected) => {
    expect(await collectStream(stream(...pieces))).toEqual(expected);
  });
});
