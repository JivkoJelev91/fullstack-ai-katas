import type { AgentMessage, ToolCall, ToolChatModel } from "../../agents/shared/tool-chat";
import { AGENT_PROMPT } from "./prompts";
import type { Session, Tool } from "./tools";

export interface AgentOptions {
  tools: Record<string, Tool>;
  session: Session;
  /** Asks a person before a dangerous tool runs. */
  approve: (call: ToolCall) => Promise<boolean>;
  maxSteps?: number;
}

/** The agent loop: the model asks for tools, the code runs them (dangerous ones only after approval). */
export async function runAgent(question: string, model: ToolChatModel, options: AgentOptions): Promise<string> {
  const { tools, session, approve, maxSteps = 5 } = options;
  const messages: AgentMessage[] = [
    { role: "system", content: AGENT_PROMPT },
    { role: "user", content: question },
  ];
  const specs = Object.values(tools).map((tool) => tool.spec);

  for (let step = 0; step < maxSteps; step++) {
    const { message } = await model.chat({ messages, tools: specs });
    messages.push(message);
    if (!message.toolCalls?.length) return message.content;

    for (const call of message.toolCalls) {
      const tool = tools[call.name];
      let result;
      if (!tool) result = { content: `Unknown tool: ${call.name}`, isError: true };
      else if (tool.dangerous && !(await approve(call))) result = { content: "The person did not approve this.", isError: true };
      else {
        let args: Record<string, unknown>;
        try {
          args = JSON.parse(call.arguments);
        } catch {
          args = {};
        }
        result = await tool.run(args, session);
      }
      messages.push({ role: "tool", toolCallId: call.id, content: result.content, ...(result.isError ? { isError: true } : {}) });
    }
  }
  throw new Error(`The agent did not finish in ${maxSteps} steps`);
}
