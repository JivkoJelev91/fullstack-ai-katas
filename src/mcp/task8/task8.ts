/**
 * MCP-008: Call the Right Server
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:mcp:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Client } from "@modelcontextprotocol/client";

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in callTool, at the bottom of the file.
// ============================================================================
const SEPARATOR = "__"; // "files__read_file" = server "files", tool "read_file"

/** All texts of the result, joined with a new line, and whether the tool says that it failed. */
function toAnswer(result: Awaited<ReturnType<Client["callTool"]>>): { text: string; isError: boolean } {
  const content = result.content as { text: string }[];
  return { text: content.map((item) => item.text).join("\n"), isError: result.isError === true };
}

// ============================================================================
// YOUR CODE: only inside this function.
// How a client calls a tool of its server, here a tool "add":
//   const result = await client.callTool({ name: "add", arguments: { a: 1, b: 2 } });
// text.indexOf("x") is the place of the first "x" in a text.
// ============================================================================
export async function callTool(servers: Record<string, Client>, name: string, args: Record<string, unknown>): Promise<{ text: string; isError: boolean }> {
  throw new Error("Not implemented: callTool");
}
