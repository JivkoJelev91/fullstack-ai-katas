import { describe, expect, it } from "vitest";
import { createServer } from "../../src/mcp/task4/task4";
import { connect } from "../support/mcp";

const notes = [
  { id: "1", title: "Shopping", text: "Milk, bread" },
  { id: "2", title: "Ideas", text: "Learn MCP" },
];

describe("MCP-004", () => {
  it("lists every note as a resource", async () => {
    const client = await connect(createServer(notes));
    const { resources } = await client.listResources();
    expect(resources.map(({ uri, name }) => ({ uri, name }))).toEqual([
      { uri: "note://1", name: "Shopping" },
      { uri: "note://2", name: "Ideas" },
    ]);
  });

  it("has the template note://{id}", async () => {
    const client = await connect(createServer(notes));
    const { resourceTemplates } = await client.listResourceTemplates();
    expect(resourceTemplates).toHaveLength(1);
    expect(resourceTemplates[0]).toMatchObject({ name: "note", uriTemplate: "note://{id}" });
  });

  it("reads one note", async () => {
    const client = await connect(createServer(notes));
    const { contents } = await client.readResource({ uri: "note://2" });
    expect(contents).toEqual([{ uri: "note://2", text: "Learn MCP" }]);
  });

  it.each([
    ["1", "Milk, bread"],
    ["2", "Learn MCP"],
  ])("note://%s", async (id, text) => {
    const client = await connect(createServer(notes));
    expect((await client.readResource({ uri: `note://${id}` })).contents).toEqual([{ uri: `note://${id}`, text }]);
  });

  it("fails for a note that doesn't exist", async () => {
    const client = await connect(createServer(notes));
    await expect(client.readResource({ uri: "note://9" })).rejects.toThrow("Note not found: 9");
  });

  it("lists nothing without notes", async () => {
    const client = await connect(createServer([]));
    expect((await client.listResources()).resources).toEqual([]);
  });

  it("works with other notes too", async () => {
    const client = await connect(createServer([{ id: "abc", title: "Trip", text: "Pack the tent" }]));
    expect((await client.listResources()).resources.map((r) => r.uri)).toEqual(["note://abc"]);
    expect((await client.readResource({ uri: "note://abc" })).contents).toEqual([{ uri: "note://abc", text: "Pack the tent" }]);
  });
});
