import { McpServer } from "@modelcontextprotocol/server";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { filesServer, mailServer } from "../../src/mcp/task6/servers";
import { callTool, listAllTools } from "../../src/mcp/task6/task6";
import { connect } from "../support/mcp";

const setup = async () => ({ mail: await connect(mailServer()), files: await connect(filesServer()) });

describe("MCP-006", () => {
  it("lists the tools of both servers with the server's name in front", async () => {
    const tools = await listAllTools(await setup());
    expect(tools.map(({ name, description }) => ({ name, description }))).toEqual([
      { name: "mail__search", description: "Search the mail" },
      { name: "files__search", description: "Search the files" },
      { name: "files__read_file", description: "Read a file" },
    ]);
  });

  it("gives every tool its inputSchema as parameters", async () => {
    const tools = await listAllTools(await setup());
    expect(tools[0]!.parameters).toMatchObject({ type: "object", properties: { word: { type: "string" } } });
    expect(tools[2]!.parameters).toMatchObject({ type: "object", properties: { path: { type: "string" } } });
  });

  it("sends the call to the right server", async () => {
    expect(await callTool(await setup(), "files__read_file", { path: "a.txt" })).toEqual({ text: "Contents of a.txt", isError: false });
  });

  it("calls the tool of the named server when two have the same tool", async () => {
    const servers = await setup();
    expect(await callTool(servers, "mail__search", { word: "invoice" })).toEqual({ text: "2 mails with invoice", isError: false });
    expect(await callTool(servers, "files__search", { word: "invoice" })).toEqual({ text: "report.txt\ninvoice.md", isError: false });
  });

  it("passes on isError", async () => {
    expect(await callTool(await setup(), "files__read_file", { path: "b.txt" })).toEqual({ text: "No file b.txt", isError: true });
  });

  it("throws for an unknown server", async () => {
    await expect(callTool(await setup(), "news__search", {})).rejects.toThrow("Unknown server: news");
  });

  it("splits at the first __ only", async () => {
    const server = new McpServer({ name: "db", version: "1.0.0" });
    server.registerTool("get__row", { description: "Get a row", inputSchema: z.object({}) }, async () => ({ content: [{ type: "text", text: "row 1" }] }));
    const servers = { db: await connect(server) };
    expect((await listAllTools(servers)).map((tool) => tool.name)).toEqual(["db__get__row"]);
    expect(await callTool(servers, "db__get__row", {})).toEqual({ text: "row 1", isError: false });
  });

  it("returns [] without servers", async () => {
    expect(await listAllTools({})).toEqual([]);
  });
});
