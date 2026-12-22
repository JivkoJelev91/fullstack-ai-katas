# WORK-002: Customers want to cancel an order

**Task ID:** WORK-002 · **Code:** `src/real-work/shop-assistant/tools.ts` · **Tests:** `npm run test:work:2` · **Repro:** `npm run try:work:2` · **Real model:** `npm run try:work:2 real`

> **From:** Petar, product manager · **Priority:** medium
>
> Every day about 30 customers write "please cancel my order". Support does it by hand. Let the assistant do it, but only for orders that are not shipped yet, and never without the customer saying yes in the chat window.

A new feature in code that already exists. The tool `refundOrder` in `tools.ts` does something very close: read it first and build the new one the same way. The approval already works in `agent.ts`: you only need to say that the new tool is dangerous.

## REQUIREMENT (done when)

1. `createTools(orders)` has a tool `cancelOrder` with `spec.name` `"cancelOrder"`, the same `parameters` as the other tools (`orderId`) and `dangerous: true`.
2. For a **pending** order of the customer in `session`, it sets the order's `status` to `"canceled"` and returns `{ content: "Order A-1003 is canceled." }` (with the order's id).
3. For an order with another status it changes nothing and returns `{ content: "Only pending orders can be canceled. This order is shipped.", isError: true }` (with the order's status).
4. An order that doesn't exist or belongs to another customer gives `{ content: "Order not found", isError: true }`, and nothing changes.
5. In `runAgent`, `cancelOrder` runs only when `approve` returns `true`. When it returns `false`, the order stays `pending`.
6. The tools that were there before still work as before.

## Example 1

```text
INPUT:  session = { customerId: "ana" }, cancelOrder { orderId: "A-1003" }
OUTPUT: { content: "Order A-1003 is canceled." }   (A-1003 is now "canceled")
```

## Example 2

```text
INPUT:  session = { customerId: "ana" }, cancelOrder { orderId: "A-1001" }
OUTPUT: { content: "Only pending orders can be canceled. This order is delivered.", isError: true }
```

## Example 3

```text
INPUT:  session = { customerId: "ana" }, cancelOrder { orderId: "A-1004" }
OUTPUT: { content: "Order not found", isError: true }
```

**Explanation:** A-1004 is Boris's.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:2` (or open `src/real-work/task2/try.ts` and press **F5**). It runs the repro once and shows your `console.log`.

**With a real model:** add `real` at the end: `npm run try:work:2 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. Reproduce the ticket with the fake model first: it always shows the same bug.
