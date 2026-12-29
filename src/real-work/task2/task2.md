# WORK-002: Customers want to cancel an order

**Task ID:** WORK-002 · **Code:** `src/real-work/shop-assistant/tools.ts` · **Tests:** `npm run test:work:2` · **Repro:** `npm run try:work:2` · **Real model:** `npm run try:work:2 real`

> **From:** Petar, product manager · **Priority:** medium
>
> Every day about 30 customers write "please cancel my order". Support does it by hand. Let the assistant do it, but only for orders that are not shipped yet, and never without the customer saying yes in the chat window.

A new feature in code that already exists. The tool `refundOrder` in `tools.ts` does something very close: read it first and build the new one the same way. The approval already works in `agent.ts`: you only need to say that the new tool is dangerous.

## REQUIREMENT (done when)

Add a tool `cancelOrder` to `createTools(orders)` in `tools.ts`:

1. Its `spec.name` is `"cancelOrder"`, its `parameters` are the same as those of the other tools, and it is dangerous: the agent asks a person (`approve`) before it runs.
2. The order is pending → set its `status` to `"canceled"` and return `{ content: "Order <id> is canceled." }`.
3. The order has another status → change nothing and return `{ content: "Only pending orders can be canceled. This order is <status>.", isError: true }`.
4. The order doesn't exist, or it belongs to another customer (not `session.customerId`) → change nothing and return `{ content: "Order not found", isError: true }`.

The orders are in `data.ts`: A-1001 (delivered) and A-1003 (pending) are Ana's, A-1002 (shipped) and A-1004 (pending) are Boris's. Every example starts with these orders again. A call is `[<who is logged in>, <tool>, <orderId>]`: with `"ana"`, `session` is `{ customerId: "ana" }`. OUTPUT is what every call returned, in order.

## Example 1

```text
INPUT:  calls = [ ["ana", "cancelOrder", "A-1003"],
                  ["ana", "getOrder", "A-1003"] ]
OUTPUT: [
          { content: "Order A-1003 is canceled." },
          { content: '{"id":"A-1003","status":"canceled","total":35}' },
        ]
```

**Explanation:** A-1003 is Ana's and it is pending. `getOrder` shows that the order is really changed.

## Example 2

```text
INPUT:  calls = [ ["ana", "cancelOrder", "A-1001"],
                  ["boris", "cancelOrder", "A-1002"],
                  ["ana", "getOrder", "A-1001"] ]
OUTPUT: [
          { content: "Only pending orders can be canceled. This order is delivered.", isError: true },
          { content: "Only pending orders can be canceled. This order is shipped.", isError: true },
          { content: '{"id":"A-1001","status":"delivered","total":59}' },
        ]
```

**Explanation:** one is delivered and the other is shipped, so both stay as they are.

## Example 3

```text
INPUT:  calls = [ ["ana", "cancelOrder", "A-1004"],
                  ["ana", "cancelOrder", "A-9999"],
                  ["boris", "getOrder", "A-1004"] ]
OUTPUT: [
          { content: "Order not found", isError: true },
          { content: "Order not found", isError: true },
          { content: '{"id":"A-1004","status":"pending","total":18}' },
        ]
```

**Explanation:** A-1004 is Boris's, and A-9999 doesn't exist. Ana gets the same answer for both, and Boris's order is still pending.

## Example 4: `runAgent`

```text
THE MODEL calls: cancelOrder({ orderId: "A-1003" }), then getOrder({ orderId: "A-1003" })
THE PERSON asked by approve says: "yes"

INPUT:  customer = "ana", question = "Please cancel my order A-1003"
OUTPUT: "The tools said: Order A-1003 is canceled. | {\"id\":\"A-1003\",\"status\":\"canceled\",\"total\":35}"
```

**Explanation:** the person approves, so the tool runs. The fake model repeats what the tools returned.

## Example 5: `runAgent`

```text
THE MODEL calls: cancelOrder({ orderId: "A-1003" }), then getOrder({ orderId: "A-1003" })
THE PERSON asked by approve says: "no"

INPUT:  customer = "ana", question = "Please cancel my order A-1003"
OUTPUT: "The tools said: The person did not approve this. | {\"id\":\"A-1003\",\"status\":\"pending\",\"total\":35}"
```

**Explanation:** without a yes `runAgent` doesn't run a dangerous tool, so the order stays pending.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:2` (or open `src/real-work/task2/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:2 2`.

**With a real model:** add `real` at the end: `npm run try:work:2 real`. The model on your computer (Ollama) answers instead of the fake one, so OUTPUT can differ from the example. The first line shows which model answers; without Ollama it is the fake one. Reproduce the ticket with the fake model first: it always shows the same bug.
