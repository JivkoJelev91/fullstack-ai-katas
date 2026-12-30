/**
 * MCP-006: Tools from Two Servers
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:mcp:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Client } from "@modelcontextprotocol/client";
import type { ToolSpec } from "../../agents/shared/tool-chat";

// ============================================================================
// YOUR CODE: only inside this function.
// Object.entries(servers)                          gives the pairs [name, client]
// const { tools } = await client.listTools();      tools[i] = { name, description, inputSchema }
// For TypeScript a description can be missing: tool.description ?? ""
// ============================================================================
const SEPARATOR = "__"; // between the server's name and the tool's name

export async function listAllTools(servers: Record<string, Client>): Promise<ToolSpec[]> {
  throw new Error("Not implemented: listAllTools");
}
