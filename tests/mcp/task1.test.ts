import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task1/task1";
import { connect } from "../support/mcp";

const notes = ["Buy milk", "Call Ana", "Milk is cheap"];
const search = async (word: string) => {
  const client = await connect(createServer(notes));
  return (await client.callTool({ name: "search_notes", arguments: { word } })).content;
};

describe("MCP-001", () => {
  it("has the tool search_notes", async () => {
    const client = await connect(createServer(notes));
    const { tools } = await client.listTools();
    expect(tools.map((tool) => tool.name)).toEqual(["search_notes"]);
    expect(tools[0]!.inputSchema.properties).toHaveProperty("word");
  });

  it("returns the notes with the word", async () => {
    expect(await search("milk")).toEqual([{ type: "text", text: "Buy milk\nMilk is cheap" }]);
  });

  it("says when nothing is found", async () => {
    expect(await search("pizza")).toEqual([{ type: "text", text: "No notes found" }]);
  });

  it.each([
    ["MILK", "Buy milk\nMilk is cheap"],
    ["ana", "Call Ana"],
    ["cheap", "Milk is cheap"],
    ["mil", "Buy milk\nMilk is cheap"],
  ])("the word %s", async (word, expected) => {
    expect(await search(word)).toEqual([{ type: "text", text: expected }]);
  });
});
