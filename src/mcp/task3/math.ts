// The MCP server of the examples in task3.md (used by try.ts and the tests). You don't change this file.
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

/** A server with one tool: add({ a, b }) gives the text of a + b. */
export function mathServer(): McpServer {
  const server = new McpServer({ name: "math", version: "1.0.0" });
  server.registerTool(
    "add",
    { description: "Add two numbers", inputSchema: z.object({ a: z.number(), b: z.number() }) },
    async ({ a, b }) => ({ content: [{ type: "text", text: String(a + b) }] }),
  );
  return server;
}

/** A tool call of the model: add({ a, b }) with this id. */
export const add = (id: string, a: number, b: number) => ({ id, name: "add", arguments: JSON.stringify({ a, b }) });
