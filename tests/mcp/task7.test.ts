import { describe, expect, it } from "vitest";
import { createServer, type Note } from "../../src/mcp/task7/task7";
import { connect } from "../support/mcp";

// Tests 1-3 are the examples in task7.md, with the same data. Every test checks only what the app gets.
// npm run test:mcp:7 1 runs only test 1; npm run try:mcp:7 1 runs the same call without the tests.

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];
const mixed = [
  { id: "7", title: "Trip", text: "Pack the tent" },
  { id: "3", title: "Books", text: "Read more" },
  { id: "abc", title: "Gifts", text: "A pen for Ann" },
];
/** An app connects to a new server with these notes and asks for the list. */
const list = async (all: Note[]) => (await connect(createServer(all))).listResources();

describe("MCP-007", () => {
  it("1. Example 1: two notes", async () => {
    expect(await list(notes)).toEqual({
      resources: [
        { uri: "note://1", name: "Shopping", description: "A note" },
        { uri: "note://2", name: "Ideas", description: "A note" },
      ],
    });
  });

  it("2. Example 2: three notes, in their order", async () => {
    expect(await list(mixed)).toEqual({
      resources: [
        { uri: "note://7", name: "Trip", description: "A note" },
        { uri: "note://3", name: "Books", description: "A note" },
        { uri: "note://abc", name: "Gifts", description: "A note" },
      ],
    });
  });

  it("3. Example 3: no notes", async () => {
    expect(await list([])).toEqual({ resources: [] });
  });
});
