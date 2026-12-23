import { isDeepStrictEqual } from "node:util";
import { vi } from "vitest";
import type { AgentMessage, ToolCall, ToolChatModel, ToolChatRequest, ToolChatResponse } from "../../src/agents/shared/tool-chat";

export function assistant(content: string, toolCalls?: ToolCall[]): ToolChatResponse {
  return { message: { role: "assistant", content, ...(toolCalls ? { toolCalls } : {}) }, usage: { inputTokens: 50, outputTokens: 10 } };
}

export function call(id: string, name: string, args: unknown): ToolCall {
  return { id, name, arguments: typeof args === "string" ? args : JSON.stringify(args) };
}

const plain = (value: unknown) => JSON.parse(JSON.stringify(value)) as unknown;

type Step = ToolChatResponse | Error | ((request: ToolChatRequest) => Promise<ToolChatResponse>);

/** Plays back responses in order (the last one repeats) and snapshots every request. */
export function scriptedToolModel(...responses: Step[]) {
  const requests: ToolChatRequest[] = [];
  let i = 0;
  const chat = vi.fn(async (request: ToolChatRequest): Promise<ToolChatResponse> => {
    requests.push({ ...request, messages: request.messages.map((m) => structuredClone(m) as AgentMessage), tools: structuredClone(request.tools) });
    const r = responses[Math.min(i++, responses.length - 1)]!;
    if (r instanceof Error) throw r;
    if (typeof r === "function") return r(request);
    return structuredClone(r);
  });
  const model: ToolChatModel = { chat };
  return { model, chat, requests };
}

/**
 * A step that answers `response` only when the model gets exactly `messages`.
 * Any other messages → it answers with the text "the model got: <the messages>", so a wrong request shows up in OUTPUT.
 */
export function whenGets(messages: AgentMessage[], response: ToolChatResponse) {
  return async (request: ToolChatRequest): Promise<ToolChatResponse> =>
    isDeepStrictEqual(plain(request.messages), plain(messages)) ? structuredClone(response) : assistant(`the model got: ${JSON.stringify(request.messages)}`);
}
