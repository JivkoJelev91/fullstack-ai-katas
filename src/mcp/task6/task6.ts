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
// HELPERS (ready, read only)
// ============================================================================
const SEPARATOR = "__"; // "files__search" = server "files", tool "search"
// The MCP client, like a library you have not read:
//   const { tools } = await client.listTools();      tools[i] = { name, description, inputSchema }
//   const result = await client.callTool({ name: "search", arguments: { word: "x" } });
//                                                      result = { content: [{ type: "text", text }], isError?: true }
//   text.indexOf(SEPARATOR) is the place of the first "__" (-1 if there is none)

// ============================================================================
// YOUR CODE
// ============================================================================
export async function listAllTools(servers: Record<string, Client>): Promise<ToolSpec[]> {
  throw new Error("Not implemented: listAllTools");
}

export async function callTool(servers: Record<string, Client>, name: string, args: Record<string, unknown>): Promise<{ text: string; isError: boolean }> {
  throw new Error("Not implemented: callTool");
}
