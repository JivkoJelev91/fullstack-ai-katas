# Send a Picture

**Task ID:** AI-003 · **File:** `src/ai/task3/task3.ts` · **Tests:** `npm run test:ai:3`

## REQUIREMENT

Write `toOpenAI(parts)`. It turns a message made of text and pictures into the format OpenAI's API expects, in the same order. Text parts stay the same. A picture `{ type: "image", url }` becomes `{ type: "image_url", image_url: { url } }`.

## INPUT

`parts`: a list of text parts `{ type: "text", text }` and picture parts `{ type: "image", url }`.

## OUTPUT

The same list in OpenAI's format.

## EXPLANATION

Each example is a separate call. Your solution must work for all of them.

### Example 1

```text
INPUT:  parts = [{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }]
OUTPUT: [{ type: "text", text: "What is this?" }, { type: "image_url", image_url: { url: "cat.png" } }]
```

The text part is kept as it is. The picture keeps its `url` "cat.png", now inside `image_url`.

### Example 2

```text
INPUT:  parts = [{ type: "image", url: "a.png" }, { type: "text", text: "Hi" }]
OUTPUT: [{ type: "image_url", image_url: { url: "a.png" } }, { type: "text", text: "Hi" }]
```

The order stays: the picture is still first.

### Example 3

```text
INPUT:  parts = []
OUTPUT: []
```

No parts, nothing to change.
