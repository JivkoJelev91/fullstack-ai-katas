/**
 * MCP-003: An Agent That Uses MCP
 * Specification: ./task3.md (in this folder)
 * Run the tests: npm run test:mcp:3
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { Client } from "@modelcontextprotocol/client";
import type { AgentMessage, ToolCall, ToolChatModel, ToolSpec } from "../../agents/shared/tool-chat";

// Ready: the agent loop from BASIC-013. It uses your two functions.
export async function runAgent(question: string, model: ToolChatModel, client: Client): Promise<string> {
  const tools = await getTools(client);
  const messages: AgentMessage[] = [{ role: "user", content: question }];
  while (true) {
    const { message } = await model.chat({ messages, tools });
    messages.push(message);
    if (!message.toolCalls?.length) return message.content;
    for (const call of message.toolCalls) {
      messages.push({ role: "tool", toolCallId: call.id, content: await runTool(client, call) });
    }
  }
}

// ============================================================================
// YOUR CODE: only inside getTools and runTool. This is how a client talks to its server, here with a tool "translate":
//
//   const { tools } = await client.listTools();
//   // tools = [{ name: "translate", description: "Translate a word", inputSchema: { ... } }]
//
//   const result = await client.callTool({ name: "translate", arguments: { word: "cat" } });
//   // result.content = [{ type: "text", text: "котка" }]
//
// For TypeScript: a description can be missing (tool.description ?? ""), and the content needs its type:
//   const content = result.content as { text: string }[];
// ============================================================================
export async function getTools(client: Client): Promise<ToolSpec[]> {
  throw new Error("Not implemented: getTools");
}

export async function runTool(client: Client, call: ToolCall): Promise<string> {
  throw new Error("Not implemented: runTool");
}
