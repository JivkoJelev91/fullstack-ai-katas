import { Document } from "@langchain/core/documents";
import { describe, expect, it } from "vitest";
import { NotesRetriever } from "../../src/langchain/task2/task2";

describe("LC-002", () => {
  it("finds the notes with the word", async () => {
    const found = await new NotesRetriever(["Buy milk", "Call Ann", "Sell milk"]).invoke("milk");
    expect(found.map((document) => document.pageContent)).toEqual(["Buy milk", "Sell milk"]);
    expect(found[0]).toBeInstanceOf(Document);
  }, 20_000);

  it.each([
    ["Ann", ["Call Ann"]],
    ["l", ["Buy milk", "Call Ann", "Sell milk"]],
    ["Sell milk", ["Sell milk"]],
    ["pizza", []],
  ])("the query %s → %j", async (query, expected) => {
    const found = await new NotesRetriever(["Buy milk", "Call Ann", "Sell milk"]).invoke(query);
    expect(found.map((document) => document.pageContent)).toEqual(expected);
  }, 20_000);

  it("works without notes", async () => {
    expect(await new NotesRetriever([]).invoke("milk")).toEqual([]);
  });
});
