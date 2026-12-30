import { describe, expect, it } from "vitest";
import { createServer, type Note } from "../../src/mcp/task4/task4";
import { connect } from "../support/mcp";

// Tests 1-3 are the examples in task4.md, with the same data. Every test checks only what the app gets.
// npm run test:mcp:4 1 runs only test 1; npm run try:mcp:4 1 runs the same call without the tests.

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];
/** An app connects to a new server with these notes and reads one address. */
const read = async (list: Note[], uri: string) => (await connect(createServer(list))).readResource({ uri });

describe("MCP-004", () => {
  it("1. Example 1: note://2", async () => {
    expect(await read(notes, "note://2")).toEqual({ contents: [{ uri: "note://2", text: "Learn MCP" }] });
  });

  it("2. Example 2: note://abc", async () => {
    expect(await read([{ id: "abc", title: "Trip", text: "Pack the tent" }], "note://abc")).toEqual({ contents: [{ uri: "note://abc", text: "Pack the tent" }] });
  });

  it("3. Example 3: note://9 throws", async () => {
    await expect(read(notes, "note://9")).rejects.toThrow("Note not found: 9");
  });
});
