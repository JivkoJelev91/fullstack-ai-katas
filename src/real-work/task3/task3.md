# WORK-003: The model bill doubled

**Task ID:** WORK-003 · **Code:** `src/real-work/shop-assistant/` · **Tests:** `npm run test:work:3` · **Repro:** `npm run try:work:3`

> **From:** Elena, finance · **Priority:** high
>
> The bill from the model provider for November is 2.1 times the bill for October, but we had only 5% more chats. Can someone find out why before December gets the same?

## What we know

The input tokens of every request in one long chat, from the logs:

```
message  1   input   46 tokens
message 10   input  276 tokens
message 20   input  534 tokens
message 40   input 1049 tokens
one chat of 40 messages = 21868 input tokens
```

The team wrote in `README.md` that only the last messages of the chat go with every request. Then the input tokens should stop growing after a few messages. They don't.

## REQUIREMENT (done when)

1. `trimHistory(history, max)` returns the last `max` messages of `history`, in the same order. If there are `max` or fewer, it returns all of them.
2. `buildMessages(system, history, question)` returns the system prompt, then the last 10 messages of the history (`MAX_HISTORY`), then the question. It already uses `trimHistory`, so it needs no change of its own.
3. The input of a long chat stops growing. Example 3 is the same chat as in the logs above; it shows the numbers after the fix.

## Example 1: `trimHistory`

```text
INPUT:  history = [
                    { role: "user", content: "m1" },
                    { role: "assistant", content: "m2" },
                    { role: "user", content: "m3" },
                    { role: "assistant", content: "m4" },
                    { role: "user", content: "m5" },
                    { role: "assistant", content: "m6" },
                  ]
        max     = 3
OUTPUT: [
          { role: "assistant", content: "m4" },
          { role: "user", content: "m5" },
          { role: "assistant", content: "m6" },
        ]
```

**Explanation:** the last 3 of 6 messages.

## Example 2: `buildMessages`

```text
INPUT:  system   = "Be short."
        history  = [
                     { role: "user", content: "m1" },
                     { role: "assistant", content: "m2" },
                     { role: "user", content: "m3" },
                     { role: "assistant", content: "m4" },
                     { role: "user", content: "m5" },
                     { role: "assistant", content: "m6" },
                     { role: "user", content: "m7" },
                     { role: "assistant", content: "m8" },
                     { role: "user", content: "m9" },
                     { role: "assistant", content: "m10" },
                     { role: "user", content: "m11" },
                     { role: "assistant", content: "m12" },
                   ]
        question = "new?"
OUTPUT: [
          { role: "system", content: "Be short." },
          { role: "user", content: "m3" },
          { role: "assistant", content: "m4" },
          { role: "user", content: "m5" },
          { role: "assistant", content: "m6" },
          { role: "user", content: "m7" },
          { role: "assistant", content: "m8" },
          { role: "user", content: "m9" },
          { role: "assistant", content: "m10" },
          { role: "user", content: "m11" },
          { role: "assistant", content: "m12" },
          { role: "user", content: "new?" },
        ]
```

**Explanation:** only the last 10 of the 12 messages are sent, so m1 and m2 are not there.

## Example 3

```text
INPUT:  customerMessages = 40
OUTPUT: { message1: 46, message10: 174, message20: 175, message40: 175, total: 6605 }
```

**Explanation:** this is one chat in which the customer writes 40 messages; OUTPUT is the input tokens of the requests (`npm run try:work:3 3`). Before the fix: 46, 276, 534, 1049 and 21868 in total. The first message has no history yet, so it costs the same. In the first requests there are fewer than 10 old messages, and all of them are sent; `total` counts these requests too.

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:3` (or open `src/real-work/task3/try.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the OUTPUT your code gives now. For another example, add its number: `npm run try:work:3 2`.
