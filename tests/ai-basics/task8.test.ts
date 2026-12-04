import { describe, expect, it } from "vitest";
import { findBest } from "../../src/ai-basics/task8/task8";

const documents = [
  { id: "cats", vector: [0, 1] },
  { id: "refunds", vector: [1, 0] },
  { id: "prices", vector: [4, 3] },
];

describe("BASIC-008", () => {
  it("returns the most similar documents, best first", () => {
    expect(findBest([1, 0], documents, 2)).toEqual(["refunds", "prices"]);
  });

  it("depends on the question", () => {
    expect(findBest([0, 1], documents, 1)).toEqual(["cats"]);
  });

  it("returns all documents when there are fewer than count", () => {
    expect(findBest([1, 0], documents, 10)).toEqual(["refunds", "prices", "cats"]);
  });

  it("does not change the documents array", () => {
    const copy = [...documents];
    findBest([1, 0], copy, 2);
    expect(copy.map((document) => document.id)).toEqual(["cats", "refunds", "prices"]);
  });

  it.each([
    [[1, 0], 1, ["refunds"]],
    [[4, 3], 3, ["prices", "refunds", "cats"]],
    [[0, 1], 2, ["cats", "prices"]],
    [[1, 0], 0, []],
  ] as Array<[number[], number, string[]]>)("question %j, count %d → %j", (question, count, expected) => {
    expect(findBest(question, documents, count)).toEqual(expected);
  });
});
