// Repro of WORK-002: Ana asks the agent to cancel her order. Run it: npm run try:work:2
import type { ToolChatModel, ToolChatResponse } from "../../agents/shared/tool-chat";
import { runAgent } from "../shop-assistant/agent";
import { copyOrders } from "../shop-assistant/data";
import { createTools } from "../shop-assistant/tools";

const answers: ToolChatResponse[] = [
  { message: { role: "assistant", content: "", toolCalls: [{ id: "c1", name: "cancelOrder", arguments: '{"orderId":"A-1003"}' }] }, usage: { inputTokens: 50, outputTokens: 10 } },
  { message: { role: "assistant", content: "Done, your order is canceled." }, usage: { inputTokens: 80, outputTokens: 8 } },
];
let step = 0;
const model: ToolChatModel = {
  async chat({ messages }) {
    const last = messages.at(-1)!;
    if (last.role === "tool") console.log("tool result:", last.content);
    return answers[Math.min(step++, answers.length - 1)]!;
  },
};

const orders = copyOrders();
const text = await runAgent("Please cancel my order A-1003", model, {
  tools: createTools(orders),
  session: { customerId: "ana" },
  approve: async (call) => (console.log("approve?", call.name, call.arguments, "→ yes"), true),
});
console.log("answer:     ", text);
console.log("OUTPUT:      A-1003 is", orders.find((o) => o.id === "A-1003")!.status);
console.log('EXPECTED:    tool result "Order A-1003 is canceled.", A-1003 is canceled');
