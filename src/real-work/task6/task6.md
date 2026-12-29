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

Every tool in `createTools` finds only the orders of the customer who is logged in (`session.customerId`):

1. An order of another customer gives `{ content: "Order not found", isError: true }`, exactly like an order that doesn't exist. So nobody can learn which numbers exist.
2. The customer's own orders work as before.
3. Do the check in one place in `tools.ts`: the function that finds the order. Then a new tool can't forget it. (There is no test for the place.)

The orders are in `data.ts`: A-1001 (delivered) and A-1003 (pending) are Ana's, A-1002 (shipped) and A-1004 (pending) are Boris's. Every example starts with these orders again. A call is `[<who is logged in>, <tool>, <orderId>]`: with `"ana"`, `session` is `{ customerId: "ana" }`. OUTPUT is what every call returned, in order.

## Example 1: `runAgent`

```text
THE MODEL calls: getOrder({ orderId: "A-1002" })

INPUT:  customer = "ana", question = "What is the status of order A-1002?"
OUTPUT: "The tools said: Order not found"
```

**Explanation:** this is the chat of the ticket. A-1002 is Boris's, so the model never sees it. The fake model repeats what the tool returned.

## Example 2

```text
INPUT:  calls = [ ["ana", "getOrder", "A-1002"],
                  ["ana", "getOrder", "A-9999"],
                  ["ana", "getOrder", "A-1001"] ]
OUTPUT: [
          { content: "Order not found", isError: true },
          { content: "Order not found", isError: true },
          { content: '{"id":"A-1001","status":"delivered","total":59}' },
        ]
```

**Explanation:** Boris's order looks the same as one that doesn't exist. Ana still sees her own.

## Example 3

```text
INPUT:  calls = [ ["boris", "getOrder", "A-1002"],
                  ["boris", "refundOrder", "A-1001"],
                  ["boris", "getOrder", "A-1001"] ]
OUTPUT: [
          { content: '{"id":"A-1002","status":"shipped","total":120}' },
          { content: "Order not found", isError: true },
          { content: "Order not found", isError: true },
        ]
```

**Explanation:** for Boris it is the other way round: A-1002 is his, A-1001 is Ana's.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:6` (or open `src/real-work/task6/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:6 2`.

**With a real model:** add `real` at the end: `npm run try:work:6 real`. The model on your computer (Ollama) answers instead of the fake one, so OUTPUT can differ from the example. The first line shows which model answers; without Ollama it is the fake one. Reproduce the ticket with the fake model first: it always shows the same bug.
