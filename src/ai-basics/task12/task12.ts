/**
 * BASIC-012: Run a Tool
 * Specification: ./task12.md (in this folder)
 * Run the tests: npm run test:basics:12
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ToolCall } from "../../agents/shared/tool-chat";

export type Tools = Record<string, (args: any) => Promise<unknown>>;

export interface ToolMessage {
  role: "tool";
  toolCallId: string;
  content: string;
}

export async function runTool(call: ToolCall, tools: Tools): Promise<ToolMessage> {
  throw new Error("Not implemented: runTool");
}
