/**
 * MCP-004: Notes as Resources
 * Specification: ./task4.md (in this folder)
 * Run the tests: npm run test:mcp:4
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/server";

export interface Note {
  id: string;
  title: string;
  text: string;
}

// ============================================================================
// YOUR CODE: only inside createServer, before return. Register a resource template like this:
// server.registerResource(
//   "name",
//   new ResourceTemplate("scheme://{id}", { list: async () => ({ resources: [...] }) }),
//   { description: "What it is" },
//   async (uri, variables) => ({ contents: [...] }),
// );
// uri is a URL object: uri.href is its text. variables.id is the {id} part of the address.
// ============================================================================
export function createServer(notes: Note[]): McpServer {
  const server = new McpServer({ name: "notes", version: "1.0.0" });
  throw new Error("Not implemented: createServer");
}
