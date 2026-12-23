/**
 * AGENT-005: The Same Call Again
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:agents:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { AgentMessage, ToolCall, ToolChatModel } from "../shared/tool-chat";

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here (also runAgent at the bottom).
// ============================================================================

/** JSON text of a value with the keys of every object sorted: { b: 1, a: 2 } → '{"a":2,"b":1}'. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${canonical(item)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

// ============================================================================
// YOUR CODE: only inside this function.
// canonical(JSON.parse(text)) gives the same text for the same values. JSON.parse throws when the text is not JSON.
// previous.some((p) => ...) is true when the function gives true for one of them.
// ============================================================================

export function isRepeat(previous: ToolCall[], call: ToolCall): boolean {
  throw new Error("Not implemented: isRepeat");
}

// Everything below is done: the agent loop from BASIC-013, which asks isRepeat before every tool call.
export type Tools = Record<string, (args: any) => Promise<unknown>>;

export async function runAgent(question: string, model: ToolChatModel, tools: Tools, maxSteps: number): Promise<string> {
  const messages: AgentMessage[] = [{ role: "user", content: question }];
  const done: ToolCall[] = [];
  for (let step = 0; step < maxSteps; step++) {
    const { message } = await model.chat({ messages, tools: [] });
    messages.push(message);
    if (!message.toolCalls?.length) return message.content;
    for (const call of message.toolCalls) {
      if (isRepeat(done, call)) {
        const content = `You already called ${call.name} with these arguments. Use the result you have.`;
        messages.push({ role: "tool", toolCallId: call.id, content, isError: true });
        continue;
      }
      done.push(call);
      const result = await tools[call.name]!(JSON.parse(call.arguments));
      messages.push({ role: "tool", toolCallId: call.id, content: JSON.stringify(result) });
    }
  }
  throw new Error(`The agent did not finish in ${maxSteps} steps`);
}
