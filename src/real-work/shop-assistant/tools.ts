import type { ToolSpec } from "../../agents/shared/tool-chat";
import type { Order } from "./data";

/** Who is talking to the assistant. It comes from the login, never from the model. */
export interface Session {
  customerId: string;
}

export interface ToolResult {
  content: string;
  isError?: boolean;
}

export interface Tool {
  spec: ToolSpec;
  /** A dangerous tool changes something, so the agent runs it only after a person approves. */
  dangerous: boolean;
  run(args: Record<string, unknown>, session: Session): Promise<ToolResult>;
}

const NOT_FOUND: ToolResult = { content: "Order not found", isError: true };

const orderIdSchema = { type: "object", properties: { orderId: { type: "string" } }, required: ["orderId"] };

/** The tools of the agent, working on these orders. */
export function createTools(orders: Order[]): Record<string, Tool> {
  const find = (orderId: unknown) => orders.find((order) => order.id === orderId);

  return {
    getOrder: {
      spec: { name: "getOrder", description: "Get the status and total of an order", parameters: orderIdSchema },
      dangerous: false,
      async run(args) {
        const order = find(args.orderId);
        if (!order) return NOT_FOUND;
        return { content: JSON.stringify({ id: order.id, status: order.status, total: order.total }) };
      },
    },

    refundOrder: {
      spec: { name: "refundOrder", description: "Refund a delivered order", parameters: orderIdSchema },
      dangerous: true,
      async run(args, session) {
        const order = find(args.orderId);
        if (!order || order.customerId !== session.customerId) return NOT_FOUND;
        if (order.status !== "delivered") return { content: `Only delivered orders can be refunded. This order is ${order.status}.`, isError: true };
        if (order.refunded) return { content: `Order ${order.id} is already refunded.`, isError: true };
        order.refunded = true;
        return { content: `Order ${order.id} is refunded: ${order.total} euros.` };
      },
    },
  };
}
