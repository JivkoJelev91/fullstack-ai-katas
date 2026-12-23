/**
 * MCP-001: A Server with One Tool
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:mcp:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// ============================================================================
// YOUR CODE: only inside createServer, before return. Register a tool like this:
// server.registerTool(
//   "tool_name",
//   { description: "What it does", inputSchema: z.object({ ... }) },
//   async (input) => ({ content: [{ type: "text", text: "the result" }] }),
// );
// input is what the client sent, already checked by the schema: input.word is the word.
// ============================================================================
export function createServer(notes: string[]): McpServer {
  const server = new McpServer({ name: "notes", version: "1.0.0" });
  throw new Error("Not implemented: createServer");
}
