# Read a Broken Stream

**Task ID:** AI-004 · **File:** `src/ai/task4/task4.ts` · **Tests:** `npm run test:ai:4` · **Try:** F5 or `npm run try:ai:4`

## REQUIREMENT

In BACKEND-013 you sent SSE events; now you read them. The network cuts the text anywhere, so wait until an event is complete. Write `readTexts(chunks)`: an event is `data: {"text":"Hel"}` followed by an empty line (`\n\n`). Keep a `buffer`, add every chunk to it, and while it has a `\n\n`, take the event before it out and read its JSON. Return the `text` of every complete event; what is left without `\n\n` at the end is not complete.

## Example 1

```text
INPUT:  chunks = 'data: {"te', 'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n'
OUTPUT: ["Hel", "lo"]
```

**Explanation:** the first chunk ends in the middle of an event, so it waits in the buffer until the second one completes it.

## Example 2

```text
INPUT:  chunks = 'data: {"text":"Hi"}\n\ndata: {"te'   (the stream stops here)
OUTPUT: ["Hi"]
```

**Explanation:** the second event never got its `\n\n`.

## Example 3

```text
INPUT:  no chunks
OUTPUT: []
```

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:ai:4` (or open `task4.ts` and press **F5**). It calls `readTexts` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ai:4 2`.
