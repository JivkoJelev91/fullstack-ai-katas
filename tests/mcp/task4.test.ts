import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task4/task4";
import { connect } from "../support/mcp";

// Tests 1-4 are the examples in task4.md, with the same data. Every test checks only what the MCP client gets.
// npm run test:mcp:4 1 runs only test 1; npm run try:mcp:4 1 runs the same call without the tests.

const notes = () => [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];

describe("MCP-004", () => {
  it("1. Example 1: listResources()", async () => {
    expect(await (await connect(createServer(notes()))).listResources()).toEqual({
      resources: [
        { name: "Shopping", uri: "note://1", description: "A note" },
        { name: "Ideas", uri: "note://2", description: "A note" },
      ],
    });
  });

  it("2. Example 2: readResource note://2", async () => {
    expect(await (await connect(createServer(notes()))).readResource({ uri: "note://2" })).toEqual({ contents: [{ uri: "note://2", text: "Learn MCP" }] });
  });

  it("3. Example 3: readResource note://9 → throws", async () => {
    await expect((await connect(createServer(notes()))).readResource({ uri: "note://9" })).rejects.toThrow("Note not found: 9");
  });

  it("4. Example 4: one note abc, readResource note://abc", async () => {
    const client = await connect(createServer([{ id: "abc", title: "Trip", text: "Pack the tent" }]));
    expect(await client.readResource({ uri: "note://abc" })).toEqual({ contents: [{ uri: "note://abc", text: "Pack the tent" }] });
  });
});
