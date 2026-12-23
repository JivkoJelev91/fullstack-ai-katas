// The two example servers of task6.md, used by try.ts and the tests.
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

export function mailServer(): McpServer {
  const server = new McpServer({ name: "mail", version: "1.0.0" });
  server.registerTool("search", { description: "Search the mail", inputSchema: z.object({ word: z.string() }) }, async ({ word }) => ({
    content: [{ type: "text", text: `2 mails with ${word}` }],
  }));
  return server;
}

export function filesServer(): McpServer {
  const server = new McpServer({ name: "files", version: "1.0.0" });
  server.registerTool("search", { description: "Search the files", inputSchema: z.object({ word: z.string() }) }, async ({ word }) => ({
    content: [{ type: "text", text: `report.txt` }, { type: "text", text: `${word}.md` }],
  }));
  server.registerTool("read_file", { description: "Read a file", inputSchema: z.object({ path: z.string() }) }, async ({ path }) =>
    path === "a.txt" ? { content: [{ type: "text", text: "Contents of a.txt" }] } : { content: [{ type: "text", text: `No file ${path}` }], isError: true },
  );
  return server;
}

// A server whose tool name has "__" in it (Example 7).
export function dbServer(): McpServer {
  const server = new McpServer({ name: "db", version: "1.0.0" });
  server.registerTool("get__row", { description: "Get a row", inputSchema: z.object({}) }, async () => ({ content: [{ type: "text", text: "row 1" }] }));
  return server;
}
