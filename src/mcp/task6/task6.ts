/**
 * MCP-006: Tools from Two Servers
 * Specification: ./task6.md (in this folder)
 * Run the tests: npm run test:mcp:6
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Client } from "@modelcontextprotocol/client";
import type { ToolSpec } from "../../agents/shared/tool-chat";

const SEPARATOR = "__"; // "files__search" = server "files", tool "search"

export async function listAllTools(servers: Record<string, Client>): Promise<ToolSpec[]> {
  throw new Error("Not implemented: listAllTools");
}

// text.indexOf(SEPARATOR) is the place of the first "__"
export async function callTool(servers: Record<string, Client>, name: string, args: Record<string, unknown>): Promise<{ text: string; isError: boolean }> {
  throw new Error("Not implemented: callTool");
}
