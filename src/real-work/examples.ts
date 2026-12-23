// HELPERS of the tickets WORK-001 … WORK-006: ready, don't change them.
// They call the code of shop-assistant with fake models that always behave the same, so every example can be repeated.
import { isDeepStrictEqual } from "node:util";
import { LLMProviderError, type ChatMessage, type CompletionRequest, type LLMClient } from "../ai/shared/llm";
import type { ToolChatModel, ToolChatResponse } from "../agents/shared/tool-chat";
import { realOr, realToolsOr } from "../ai-basics/try-helpers";
import { runAgent } from "./shop-assistant/agent";
import { answerQuestion } from "./shop-assistant/assistant";
import { copyOrders } from "./shop-assistant/data";
import { buildMessages } from "./shop-assistant/history";
import { completeReliably } from "./shop-assistant/llm-client";
import { AGENT_PROMPT } from "./shop-assistant/prompts";
import { createTools, type ToolResult } from "./shop-assistant/tools";

// ---------------------------------------------------------------- WORK-001

/** Does what a real model does here: it answers from the first source that names a number of days or a price. */
const readsTheSources: LLMClient = {
  async complete(request) {
    const sources = request.messages[0]!.content.split("Sources:\n")[1] ?? "";
    const found = /(\d+) days|costs (\d+) euros/.exec(sources);
    const text = found?.[1] ? `You have ${found[1]} days.` : found?.[2] ? `It costs ${found[2]} euros.` : "I don't know.";
    return { text, stopReason: "end", usage: { inputTokens: 412, outputTokens: 9 } };
  },
};

/** Asks the assistant a question about the rules of the shop. */
export function askShop(question: string) {
  return answerQuestion(question, realOr(readsTheSources));
}

// ---------------------------------------------------------------- WORK-002 and WORK-006

export type ToolCallOf = [customerId: string, tool: string, orderId: string];

/** Makes the calls one after another on the same orders. Returns what every call returned, in order. */
export async function callTools(calls: ToolCallOf[]): Promise<ToolResult[]> {
  const tools = createTools(copyOrders());
  const results: ToolResult[] = [];
  for (const [customerId, name, orderId] of calls) {
    const tool = tools[name];
    results.push(tool ? await tool.run({ orderId }, { customerId }) : { content: `There is no tool ${name}`, isError: true });
  }
  return results;
}

const usage = { inputTokens: 50, outputTokens: 10 };
const orderIdOnly = { type: "object", properties: { orderId: { type: "string" } }, required: ["orderId"] };

/** Ana asks the agent. The fake model calls `toolNames` for `orderId`, one per step, then repeats what the tools said. */
export function askAgent(question: string, toolNames: string[], orderId: string, personSays: "yes" | "no"): Promise<string> {
  let step = 0;
  const model: ToolChatModel = {
    async chat({ messages, tools }): Promise<ToolChatResponse> {
      const name = toolNames[step++];
      if (!name) {
        const said = messages.filter((m) => m.role === "tool").map((m) => m.content);
        return { message: { role: "assistant", content: `The tools said: ${said.join(" | ")}` }, usage };
      }
      const spec = tools.find((tool) => tool.name === name);
      if (!spec) return { message: { role: "assistant", content: `I have no tool ${name}` }, usage };
      if (!isDeepStrictEqual(spec.parameters, orderIdOnly)) return { message: { role: "assistant", content: `The parameters of ${name} are not the same as those of getOrder` }, usage };
      return { message: { role: "assistant", content: "", toolCalls: [{ id: `c${step}`, name, arguments: JSON.stringify({ orderId }) }] }, usage };
    },
  };
  return runAgent(question, realToolsOr(model), { tools: createTools(copyOrders()), session: { customerId: "ana" }, approve: async () => personSays === "yes" });
}

// ---------------------------------------------------------------- WORK-003

/** About 4 characters are one token. */
const tokens = (messages: ChatMessage[]) => Math.ceil(messages.reduce((sum, m) => sum + m.content.length, 0) / 4);

/** The input tokens of a chat where the customer writes 40 messages: of some of the requests, and of all together. */
export function chatCost() {
  const history: ChatMessage[] = [];
  const inputs: number[] = [];
  for (let n = 1; n <= 40; n++) {
    const question = `Question number ${n} about my order, with a few more words in it.`;
    inputs.push(tokens(buildMessages(AGENT_PROMPT, history, question)));
    history.push({ role: "user", content: question }, { role: "assistant", content: "Here is a short answer to that question." });
  }
  return { message1: inputs[0], message10: inputs[9], message20: inputs[19], message40: inputs[39], total: inputs.reduce((a, b) => a + b, 0) };
}

// ---------------------------------------------------------------- WORK-005

const MESSAGES: ChatMessage[] = [{ role: "user", content: "How many days do I have to return an item?" }];

/**
 * A provider with problems. `plan` says what every model does, call by call: a number is an error with this status, a text is an answer.
 * The last one repeats. Every answer and error says which call it was, and how long the code waited before it.
 */
function provider(plan: Record<string, Array<number | string>>) {
  const names: Record<number, string> = { 400: "Bad request", 500: "Server error", 503: "Unavailable", 529: "Overloaded" };
  const done: Record<string, number> = {};
  const waits: number[] = [];
  let calls = 0;
  const llm: LLMClient = {
    async complete(request) {
      calls++;
      const steps = plan[request.model] ?? ["this model is not in the example"];
      const at = (done[request.model] = (done[request.model] ?? 0) + 1);
      const step = steps[Math.min(at, steps.length) - 1]!;
      const when = `call ${calls}${waits.length ? `, waits ${waits.join(" + ")} ms` : ""}`;
      if (typeof step === "number") throw new LLMProviderError(`${names[step]} (${when})`, step);
      return { text: `${step} (${request.model}, ${when})`, stopReason: "end", usage: { inputTokens: 100, outputTokens: 6 } };
    },
  };
  return { llm, wait: async (ms: number) => void waits.push(ms) };
}

/** Calls completeReliably with 2 retries. Returns the text of the answer. */
export async function askProvider(plan: Record<string, Array<number | string>>, backupModel?: string): Promise<string> {
  const { llm, wait } = provider(plan);
  const request: CompletionRequest = { model: "claude-haiku-5-5", maxTokens: 300, messages: MESSAGES };
  const response = await completeReliably(llm, request, { retries: 2, wait, ...(backupModel ? { backupModel } : {}) });
  return response.text;
}

/** Calls answerQuestion, which waits for real. Returns the answer. */
export async function askShopWhen(plan: Record<string, Array<number | string>>): Promise<string> {
  const { answer } = await answerQuestion("How many days do I have to return an item?", provider(plan).llm);
  return answer;
}
