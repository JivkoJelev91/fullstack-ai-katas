/**
 * BASIC-013: The Agent Loop
 * Specification: ./task13.md (in this folder)
 * Run the tests: npm run test:basics:13
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { AgentMessage, ToolCall, ToolChatModel } from "../../agents/shared/tool-chat";

export type Tools = Record<string, (args: any) => Promise<unknown>>;

/** Runs one tool call and returns the tool message for the model. */
export async function runTool(call: ToolCall, tools: Tools): Promise<AgentMessage> {
  const result = await tools[call.name]!(JSON.parse(call.arguments));
  return { role: "tool", toolCallId: call.id, content: JSON.stringify(result) };
}

// Call the model like this:
//   const { message } = await model.chat({ messages, tools: [] });
//   message.content is the text, message.toolCalls are the tools it wants (can be undefined)
// (A real model also needs the description of every tool. You do that in AGENT-001.)
export async function runAgent(question: string, model: ToolChatModel, tools: Tools, maxSteps: number): Promise<string> {
  throw new Error("Not implemented: runAgent");
}
