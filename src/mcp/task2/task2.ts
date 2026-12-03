/**
 * MCP-002: A Tool That Can Fail
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:mcp:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// A failed result looks like this:
//   { content: [{ type: "text", text: "why it failed" }], isError: true }
export function createServer(stock: Map<string, number>): McpServer {
  const server = new McpServer({ name: "shop", version: "1.0.0" });
  throw new Error("Not implemented: createServer");
}
