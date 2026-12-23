/**
 * MCP-003: An Agent That Uses MCP
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:mcp:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Client } from "@modelcontextprotocol/client";
import type { AgentMessage, ToolChatModel } from "../../agents/shared/tool-chat";

// ============================================================================
// YOUR CODE: only inside this function.
// const { tools } = await client.listTools();   every tool has name, description, inputSchema
// const result = await client.callTool({ name, arguments: { ... } });
// const { message } = await model.chat({ messages, tools });
// A tool call has id, name and arguments. arguments is JSON text.
// result.content[0].text is the text of a tool result (cast it: (result.content as Array<{ text: string }>)[0].text).
// ============================================================================
export async function runAgent(question: string, model: ToolChatModel, client: Client): Promise<string> {
  throw new Error("Not implemented: runAgent");
}
