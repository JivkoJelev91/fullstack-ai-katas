# Read a Broken Stream

**Task ID:** AI-004 · **File:** `src/ai/task4/task4.ts` · **Tests:** `npm run test:ai:4` · **Try:** F5 or `npm run try:ai:4`

## REQUIREMENT

The model's answer comes as SSE events, as in BACKEND-013. One event is `data: ` + a JSON like `{"text":"Hel"}` + an empty line (`\n\n`). The network cuts the answer into chunks anywhere, even in the middle of an event. Write `readTexts(chunks)`: return the `text` of every complete event, in order.

- An event is complete only when its `\n\n` has come. What is left at the end without `\n\n` is not complete: leave it out.
- One chunk can hold a piece of an event, a whole event, or several.

The new idea is a buffer: a string where you keep what has come but is not a complete event yet.

- `chunks`: the pieces as the network cut them, in order. In a real app they come one by one (`for await`); here they are an array, so you can see them.

## Example 1

```text
INPUT:  chunks = ['data: {"te', 'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n']
OUTPUT: ["Hel", "lo"]
```

**Explanation:** the first chunk is half an event, so it waits in the buffer. The second chunk completes it, and also brings a second whole event.

## Example 2

```text
INPUT:  chunks = ['data: {"text":"Hi"}\n\ndata: {"text":"Bye"}']
OUTPUT: ["Hi"]
```

**Explanation:** the JSON of the second event looks whole, but its `\n\n` never comes, so the event is not complete and is left out.

## Example 3

```text
INPUT:  chunks = ['data: {"text":"o', 'ne"}\n', '\ndata: {"text":"two"}\n\n']
OUTPUT: ["one", "two"]
```

**Explanation:** the first event comes in three chunks: its JSON is cut after `"o`, and even its `\n\n` is cut in two (one `\n` at the end of chunk 2, one at the start of chunk 3).

## Example 4

```text
INPUT:  chunks = []
OUTPUT: []
```

**Explanation:** nothing came, so there are no events.

## See your logs

Put `console.log` in `task4.ts`, then run `npm run try:ai:4` (or press **F5** in `task4.ts`): it runs Example 1. Another example: `npm run try:ai:4 2`. `console.log(chunks[i])` shows one chunk, with its line breaks as real new lines.
