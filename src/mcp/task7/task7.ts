/**
 * MCP-007: The List of All Notes
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:mcp:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/server";

export interface Note {
  id: string;
  title: string;
  text: string;
}

// Ready: the server from MCP-004. Only list is new: it calls your listNotes.
export function createServer(notes: Note[]): McpServer {
  const server = new McpServer({ name: "notes", version: "1.0.0" });
  server.registerResource(
    "note",
    new ResourceTemplate("note://{id}", { list: async () => listNotes(notes) }),
    { description: "A note" },
    async (uri, variables) => {
      const note = notes.find((note) => note.id === variables.id);
      if (!note) throw new Error(`Note not found: ${variables.id}`);
      return { contents: [{ uri: uri.href, text: note.text }] };
    },
  );
  return server;
}

// ============================================================================
// YOUR CODE: only inside this function.
// ============================================================================
export function listNotes(notes: Note[]): { resources: { uri: string; name: string }[] } {
  throw new Error("Not implemented: listNotes");
}
