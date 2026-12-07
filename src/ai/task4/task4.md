# Read a Broken Stream

**Task ID:** AI-004 · **Level:** 2 · **File:** `src/ai/task4/task4.ts` · **Tests:** `npm run test:ai:4`

In BACKEND-013 you sent events. Now you read them. The network cuts the text anywhere, even in the middle of a word, so you must wait until an event is complete.

## readTexts(chunks)

**REQUIREMENT:** An event is `data: {"text":"Hel"}` and an empty line (`\n\n`). Return the `text` of every event.

1. Keep a text `buffer`. Add every chunk to it.
2. While there is a `\n\n` in the buffer, take the event before it out of the buffer, and read its JSON.
3. When there are no more chunks, return the texts. Text left in the buffer without `\n\n` after it is not a complete event: leave it out.

**INPUT:** two chunks. The first one ends in the middle of an event

```ts
'data: {"te'
'xt":"Hel"}\n\ndata: {"text":"lo"}\n\n'
```

**OUTPUT:** `["Hel", "lo"]`

| INPUT: chunks | OUTPUT |
| --- | --- |
| `'data: {"text":"Hi"}\n\ndata: {"te'` (the stream stops here) | `["Hi"]` |
| no chunks | `[]` |
