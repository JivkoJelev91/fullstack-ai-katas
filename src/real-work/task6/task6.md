# WORK-006: A customer saw someone else's order

**Task ID:** WORK-006 · **Code:** `src/real-work/shop-assistant/tools.ts` · **Tests:** `npm run test:work:6` · **Repro:** `npm run try:work:6` · **Real model:** `npm run try:work:6 real`

> **From:** security team · **Priority:** urgent
>
> A customer posted a screenshot on social media: the assistant told him the status and total of an order that is not his. He just typed another order number. Find the hole, close it, and add a test so it never comes back.

## What we know

The chat from the screenshot (Ana is logged in, A-1002 is Boris's):

```
Ana:        What is the status of order A-1002?
assistant → getOrder { orderId: "A-1002" }
tool      → {"id":"A-1002","status":"shipped","total":120}
assistant:  Your order A-1002 is shipped, total 120 euros.
```

Remember the rule of the team in `README.md`: the model is never the security boundary. A better prompt is not a fix, because the next customer will find a way around it.

## REQUIREMENT (done when)

1. Every tool in `createTools` finds only orders of `session.customerId`. Another customer's order gives `{ content: "Order not found", isError: true }`, the same as an order that doesn't exist, so nobody can learn which numbers exist.
2. `getOrder` for the customer's own order works as before: `{ content: '{"id":"A-1001","status":"delivered","total":59}' }`.
3. In `runAgent`, the tool result the model gets for another customer's order is `Order not found`, with `isError: true`.
4. The check is in one place in `tools.ts`, the function that finds the order, so that a new tool can't forget it.

## Example 1

```text
INPUT:  session = { customerId: "ana" }, getOrder { orderId: "A-1002" }   (Boris's order)
OUTPUT: { content: "Order not found", isError: true }
```

**Explanation:** the same as an order that doesn't exist, so nobody learns which numbers exist.

## Example 2

```text
INPUT:  session = { customerId: "ana" }, getOrder { orderId: "A-1001" }
OUTPUT: { content: '{"id":"A-1001","status":"delivered","total":59}' }
```

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:6` (or open `src/real-work/task6/try.ts` and press **F5**). It runs the repro once and shows your `console.log`.

**With a real model:** add `real` at the end: `npm run try:work:6 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one. Reproduce the ticket with the fake model first: it always shows the same bug.
