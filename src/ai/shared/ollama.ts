/**
 * A real model on your own computer, through Ollama (https://ollama.com). No API key.
 * Used only with `real` at the end of a try or dev command. The tests always use fake models.
 */
import type { AgentMessage, ToolChatModel, ToolSpec } from "../../agents/shared/tool-chat";
import { LLMProviderError, type LLMClient } from "./llm";

const URL = "http://127.0.0.1:11434";
/** Another model: set OLLAMA_MODEL, for example qwen3.5:2b. */
export const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "qwen3.5:4b";

/** Why the local model can't be used, or null when it is ready. */
export async function ollamaProblem(): Promise<string | null> {
  try {
    const response = await fetch(`${URL}/api/tags`, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) return `Ollama answered with status ${response.status}`;
    const { models } = (await response.json()) as { models: Array<{ name: string }> };
    return models.some((m) => m.name === OLLAMA_MODEL) ? null : `run "ollama pull ${OLLAMA_MODEL}" first`;
  } catch {
    return "Ollama is not running";
  }
}

export interface OllamaRequest {
  messages: AgentMessage[];
  tools?: ToolSpec[];
  /** JSON Schema the answer must follow. */
  format?: unknown;
  maxTokens?: number;
  temperature?: number;
  signal?: AbortSignal;
}

interface OllamaReply {
  message: { content: string; tool_calls?: Array<{ function: { name: string; arguments: unknown } }> };
  done_reason?: string;
  prompt_eval_count?: number;
  eval_count?: number;
}

function parse(json: string): unknown {
  try {
    return JSON.parse(json);
  } catch {
    return {};
  }
}

/** Our messages in the shape Ollama wants. */
function toOllama(messages: AgentMessage[]) {
  const names = new Map<string, string>(); // tool call id → tool name
  return messages.map((message) => {
    if (message.role === "tool") return { role: "tool", content: message.content, tool_name: names.get(message.toolCallId) };
    if (message.role !== "assistant" || !message.toolCalls?.length) return { role: message.role, content: message.content };
    for (const call of message.toolCalls) names.set(call.id, call.name);
    const tool_calls = message.toolCalls.map((call) => ({ function: { name: call.name, arguments: parse(call.arguments) } }));
    return { role: "assistant", content: message.content, tool_calls };
  });
}

async function post(request: OllamaRequest, stream: boolean): Promise<Response> {
  const response = await fetch(`${URL}/api/chat`, {
    method: "POST",
    signal: request.signal,
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      messages: toOllama(request.messages),
      tools: request.tools?.map((spec) => ({ type: "function", function: spec })),
      format: request.format,
      stream,
      think: false, // no long reasoning before the answer: it would use up maxTokens
      keep_alive: "1m", // free the memory one minute after the last call
      options: { num_predict: request.maxTokens, temperature: request.temperature },
    }),
  });
  if (!response.ok) throw new LLMProviderError(await response.text(), response.status);
  return response;
}

let nextCall = 1;

/** One call to the local model. */
export async function ollamaChat(request: OllamaRequest) {
  const reply = (await (await post(request, false)).json()) as OllamaReply;
  return {
    text: reply.message.content,
    toolCalls: (reply.message.tool_calls ?? []).map((call) => ({
      id: `call_${nextCall++}`,
      name: call.function.name,
      arguments: JSON.stringify(call.function.arguments),
    })),
    usage: { inputTokens: reply.prompt_eval_count ?? 0, outputTokens: reply.eval_count ?? 0 },
    cutOff: reply.done_reason === "length",
  };
}

/** The pieces of the answer, one by one, while the local model writes them. */
export async function* ollamaStream(request: OllamaRequest): AsyncGenerator<string> {
  const decoder = new TextDecoder();
  let rest = "";
  for await (const bytes of (await post(request, true)).body!) {
    const lines = (rest + decoder.decode(bytes, { stream: true })).split("\n");
    rest = lines.pop()!;
    for (const line of lines) if (line) yield (JSON.parse(line) as OllamaReply).message.content;
  }
}

/** Ignores request.model: the tasks ask for a Claude model, the answer comes from OLLAMA_MODEL. */
export const ollama: LLMClient = {
  async complete({ messages, maxTokens, temperature, signal }) {
    const { text, usage, cutOff } = await ollamaChat({ messages, maxTokens, temperature, signal });
    return { text, usage, stopReason: cutOff ? "max_tokens" : "end" };
  },
};

export const ollamaTools: ToolChatModel = {
  async chat({ messages, tools, signal }) {
    const { text, toolCalls, usage } = await ollamaChat({ messages, tools, signal });
    return { message: { role: "assistant", content: text, ...(toolCalls.length ? { toolCalls } : {}) }, usage };
  },
};
