/**
 * MCP-005: A Prompt from the Server
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:mcp:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// ============================================================================
// YOUR CODE: only inside createServer, before return. Register a prompt like this:
// server.registerPrompt(
//   "name",
//   { description: "What it does", argsSchema: z.object({ ... }) },
//   (args) => ({ messages: [{ role: "user", content: { type: "text", text: "..." } }] }),
// );
// args is what the client sent, already checked by argsSchema: args.text, args.words.
// ============================================================================
export function createServer(): McpServer {
  const server = new McpServer({ name: "writing", version: "1.0.0" });
  throw new Error("Not implemented: createServer");
}
