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

1. `trimHistory(history, max)` returns the last `max` messages of `history`, in the same order. When there are `max` or fewer, it returns all of them.
2. It doesn't change the array it gets (it doesn't today either: the test "still works" passes before the fix, like the one for a short history).
3. `buildMessages(system, history, question)` with a history of 40 messages returns 12 messages: the system prompt, the last 10 of the history and the question.
4. `npm run try:work:3` shows the input of a 40-message chat stays flat after message 10, and the line `OUTPUT` shows how many tokens one chat of 40 messages costs now, compared to before.

## Example 1

```text
INPUT:  trimHistory([ { role: "user", content: "m1" }, { role: "assistant", content: "m2" }, ... { role: "assistant", content: "m6" } ], 3)
OUTPUT: [ { role: "assistant", content: "m4" }, { role: "user", content: "m5" }, { role: "assistant", content: "m6" } ]
```

## Example 2

```text
INPUT:  buildMessages("SYS", [ { role: "user", content: "m1" }, ... { role: "assistant", content: "m40" } ], "new?")
OUTPUT: [ { role: "system", content: "SYS" },
          { role: "user", content: "m31" }, { role: "assistant", content: "m32" }, ... { role: "assistant", content: "m40" },
          { role: "user", content: "new?" } ]
```

## Example 3

```text
INPUT:  trimHistory([ { role: "user", content: "m1" }, { role: "assistant", content: "m2" } ], 3)
OUTPUT: [ { role: "user", content: "m1" }, { role: "assistant", content: "m2" } ]
```

## See your logs

Put `console.log` anywhere in the code of `shop-assistant`, then run `npm run try:work:3` (or open `src/real-work/task3/try.ts` and press **F5**). It runs the repro once and shows your `console.log`.
