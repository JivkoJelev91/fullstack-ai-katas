// Used by try.ts and server.ts of the AI SDK tasks: the local model as an AI SDK model.
import { MockLanguageModelV4 } from "ai/test";
import type { AgentMessage, ToolSpec } from "../agents/shared/tool-chat";
import { ollamaChat, ollamaStream, type OllamaRequest } from "../ai/shared/ollama";
import { realIsReady, wantsReal } from "../ai-basics/try-helpers";

type Options = Parameters<MockLanguageModelV4["doGenerate"]>[0];

/** The AI SDK request in the shape of our Ollama client. */
function toRequest(options: Options): OllamaRequest {
  const messages = options.prompt.flatMap((message): AgentMessage[] => {
    if (message.role === "system") return [{ role: "system", content: message.content }];
    if (message.role === "tool") {
      return message.content.flatMap((part) =>
        part.type === "tool-result"
          ? [{ role: "tool" as const, toolCallId: part.toolCallId, content: JSON.stringify("value" in part.output ? part.output.value : part.output) }]
          : [],
      );
    }
    const content = message.content.map((part) => (part.type === "text" ? part.text : "")).join("");
    if (message.role === "user") return [{ role: "user", content }];
    const toolCalls = message.content.flatMap((part) =>
      part.type === "tool-call" ? [{ id: part.toolCallId, name: part.toolName, arguments: JSON.stringify(part.input) }] : [],
    );
    return [{ role: "assistant", content, toolCalls }];
  });
  const tools = options.tools?.flatMap((tool): ToolSpec[] =>
    tool.type === "function" ? [{ name: tool.name, description: tool.description ?? "", parameters: tool.inputSchema as Record<string, unknown> }] : [],
  );
  const format = options.responseFormat?.type === "json" ? (options.responseFormat.schema ?? "json") : undefined;
  return { messages, tools, format, maxTokens: options.maxOutputTokens, temperature: options.temperature, signal: options.abortSignal };
}

const usageOf = (input: number, output: number) => ({
  inputTokens: { total: input, noCache: input, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: output, text: output, reasoning: 0 },
});

/** With "real" in the command: the local model, or the fake one when there is no local model. */
export function realSdkOr(fake: MockLanguageModelV4): MockLanguageModelV4 {
  if (!wantsReal) return fake;
  return new MockLanguageModelV4({
    doGenerate: async (options) => {
      if (!(await realIsReady())) return fake.doGenerate(options);
      const { text, toolCalls, usage, cutOff } = await ollamaChat(toRequest(options));
      const reason = toolCalls.length ? "tool-calls" : cutOff ? "length" : "stop";
      return {
        content: [
          ...(text ? [{ type: "text" as const, text }] : []),
          ...toolCalls.map((call) => ({ type: "tool-call" as const, toolCallId: call.id, toolName: call.name, input: call.arguments })),
        ],
        finishReason: { unified: reason, raw: reason },
        usage: usageOf(usage.inputTokens, usage.outputTokens),
        warnings: [],
      };
    },
    doStream: async (options) => {
      if (!(await realIsReady())) return fake.doStream(options);
      const pieces = ollamaStream(toRequest(options));
      return {
        stream: new ReadableStream({
          async start(controller) {
            try {
              controller.enqueue({ type: "text-start", id: "1" });
              for await (const delta of pieces) controller.enqueue({ type: "text-delta", id: "1", delta });
              controller.enqueue({ type: "text-end", id: "1" });
              controller.enqueue({ type: "finish", finishReason: { unified: "stop", raw: "stop" }, usage: usageOf(0, 0) });
              controller.close();
            } catch (error) {
              controller.error(error);
            }
          },
        }),
      };
    },
  });
}
