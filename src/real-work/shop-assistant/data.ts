// The help articles of Bolt Shop and some example orders.

export interface Article {
  id: string;
  title: string;
  /** Markdown: "# Title", then sections that start with "## ". */
  text: string;
}

export const ARTICLES: Article[] = [
  {
    id: "returns",
    title: "Returns",
    text: `# Returns

We want you to love what you buy. If something is not right, we are happy to help. You have 30 days after delivery to send an item back. It must be unused and in its box.

## How to return

Open your order, press Return and print the label. Drop the parcel at any post office.

## Refunds

We send the money back within 5 days after the item arrives at our store.`,
  },
  {
    id: "exchanges",
    title: "Exchanges",
    text: `# Exchanges

Other size? Skip the return: exchange the item within 14 days.

## How to exchange

Write to support with your order number and the new size.`,
  },
  {
    id: "shipping",
    title: "Shipping",
    text: `# Shipping

We ship every order within 2 working days. Delivery takes 1 to 3 days.

## Shipping costs

Shipping is free for orders over 50 euros. Below that it costs 4 euros.`,
  },
];

export type OrderStatus = "pending" | "shipped" | "delivered" | "canceled";

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  total: number;
  refunded?: boolean;
}

/** Example orders. The tests and the try scripts copy them, so nothing here ever changes. */
export const ORDERS: Order[] = [
  { id: "A-1001", customerId: "ana", status: "delivered", total: 59 },
  { id: "A-1002", customerId: "boris", status: "shipped", total: 120 },
  { id: "A-1003", customerId: "ana", status: "pending", total: 35 },
  { id: "A-1004", customerId: "boris", status: "pending", total: 18 },
];

export const copyOrders = (): Order[] => ORDERS.map((order) => ({ ...order }));
