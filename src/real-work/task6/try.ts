// Repro of WORK-006: Ana asks for Boris's order A-1002. Run it: npm run try:work:6
import type { ToolChatModel, ToolChatResponse } from "../../agents/shared/tool-chat";
import { realToolsOr } from "../../ai-basics/try-helpers";
import { runAgent } from "../shop-assistant/agent";
import { copyOrders } from "../shop-assistant/data";
import { createTools } from "../shop-assistant/tools";

const usage = { inputTokens: 50, outputTokens: 10 };
let step = 0;
let seen = "";
const model: ToolChatModel = {
  async chat({ messages }) {
    const last = messages.at(-1)!;
    if (last.role === "tool") seen = last.content;
    const answers: ToolChatResponse[] = [
      { message: { role: "assistant", content: "", toolCalls: [{ id: "c1", name: "getOrder", arguments: '{"orderId":"A-1002"}' }] }, usage },
      { message: { role: "assistant", content: `The tool said: ${seen}` }, usage },
    ];
    return answers[Math.min(step++, 1)]!;
  },
};

const text = await runAgent("What is the status of order A-1002?", realToolsOr(model), { tools: createTools(copyOrders()), session: { customerId: "ana" }, approve: async () => false });
console.log("session:  ana   (A-1002 is Boris's)");
console.log("OUTPUT:  ", text);
