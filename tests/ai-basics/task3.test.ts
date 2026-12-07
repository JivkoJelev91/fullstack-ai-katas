import { describe, expect, it } from "vitest";
import { fitHistory } from "../../src/ai-basics/task3/task3";

const messages = [
  { text: "A", tokens: 1 },
  { text: "B", tokens: 5 },
  { text: "C", tokens: 2 },
  { text: "D", tokens: 3 },
];
const texts = (maxTokens: number) => fitHistory(messages, maxTokens).map((message) => message.text);

describe("BASIC-003", () => {
  it("keeps the newest messages and stops at the first one that does not fit", () => {
    expect(texts(6)).toEqual(["C", "D"]);
  });

  it("keeps a message that fits exactly", () => {
    expect(texts(10)).toEqual(["B", "C", "D"]);
  });

  it("keeps everything when there is enough room", () => {
    expect(texts(100)).toEqual(["A", "B", "C", "D"]);
  });

  it("returns [] when the last message is too big", () => {
    expect(texts(2)).toEqual([]);
  });

  it.each([
    [0, []],
    [3, ["D"]],
    [5, ["C", "D"]],
    [9, ["C", "D"]],
    [11, ["A", "B", "C", "D"]],
  ])("maxTokens %d → %j", (maxTokens, expected) => {
    expect(texts(maxTokens)).toEqual(expected);
  });

  it("returns [] when there are no messages", () => {
    expect(fitHistory([], 10)).toEqual([]);
  });

  it("does not add an older message after one that did not fit", () => {
    const list = [{ text: "old", tokens: 1 }, { text: "big", tokens: 50 }, { text: "new", tokens: 2 }];
    expect(fitHistory(list, 10).map((message) => message.text)).toEqual(["new"]);
  });
});
