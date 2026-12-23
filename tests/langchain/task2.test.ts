import { describe, expect, it } from "vitest";
import { Document } from "@langchain/core/documents";
import { NotesRetriever } from "../../src/langchain/task2/task2";

// Tests 1-3 are the examples in task2.md, with the same data. Every test checks only what the retriever returns.
// npm run test:langchain:2 1 runs only test 1; npm run try:langchain:2 1 runs the same call without the tests.

describe("LC-002", () => {
  it("1. Example 1: milk → 2 documents", async () => {
    expect(await new NotesRetriever(["Buy milk", "Call Ann", "Sell milk", "Milk is cheap today"]).invoke("milk")).toStrictEqual([new Document({ pageContent: "Buy milk" }), new Document({ pageContent: "Sell milk" })]);
  }, 20_000);

  it("2. Example 2: Sell milk → 1 document", async () => {
    expect(await new NotesRetriever(["Buy milk", "Call Ann", "Sell milk", "Milk is cheap today"]).invoke("Sell milk")).toStrictEqual([new Document({ pageContent: "Sell milk" })]);
  }, 20_000);

  it("3. Example 3: pizza → no documents", async () => {
    expect(await new NotesRetriever(["Pay the rent", "Buy bread"]).invoke("pizza")).toStrictEqual([]);
  }, 20_000);
});
