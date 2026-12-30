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
// YOUR CODE: only inside createServer, in place of the throw.
// This is how a template is registered, here for cities:
//
//   server.registerResource(
//     "city",                                                    the name
//     new ResourceTemplate("city://{name}", { list: undefined }),  the address; {name} is a place for any text
//     { description: "A city" },
//     async (uri, variables) => ({ contents: [{ uri: uri.href, text: `Welcome to ${variables.name}` }] }),
//   );
//
// An app reads city://rome → the function gets variables.name = "rome", and uri.href is "city://rome".
// list: undefined means that the app can't ask for the list of all of them (that is MCP-007).
// ============================================================================
export function createServer(notes: Note[]): McpServer {
  const server = new McpServer({ name: "notes", version: "1.0.0" });

  throw new Error("Not implemented: createServer");

  return server;
}
