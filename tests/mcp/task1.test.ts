import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task1/task1";
import { connect } from "../support/mcp";

// Tests 1-4 are the examples in task1.md, with the same data. Every test checks only what the MCP client gets back from the tool.
// npm run test:mcp:1 1 runs only test 1; npm run try:mcp:1 1 runs the same call without the tests.

const notes = () => ["Buy milk", "Call Ana", "Milk is cheap"];
const search = async (word: string) => (await connect(createServer(notes()))).callTool({ name: "search_notes", arguments: { word } });

describe("MCP-001", () => {
  it("1. Example 1: word = milk", async () => {
    expect(await search("milk")).toEqual({ content: [{ type: "text", text: "Buy milk\nMilk is cheap" }] });
  });

  it("2. Example 2: word = pizza", async () => {
    expect(await search("pizza")).toEqual({ content: [{ type: "text", text: "No notes found" }] });
  });

  it("3. Example 3: word = ANA", async () => {
    expect(await search("ANA")).toEqual({ content: [{ type: "text", text: "Call Ana" }] });
  });

  it("4. Example 4: word = mil", async () => {
    expect(await search("mil")).toEqual({ content: [{ type: "text", text: "Buy milk\nMilk is cheap" }] });
  });
});
