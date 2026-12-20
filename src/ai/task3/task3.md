# Send a Picture

**Task ID:** AI-003 · **File:** `src/ai/task3/task3.ts` · **Tests:** `npm run test:ai:3`

## REQUIREMENT

Write `toOpenAI(parts)`. It turns a message made of text and pictures into the format OpenAI's API expects, in the same order. Text parts stay the same. A picture `{ type: "image", url }` becomes `{ type: "image_url", image_url: { url } }`.

## Example 1

```text
INPUT:  parts = [{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }]
OUTPUT: [{ type: "text", text: "What is this?" }, { type: "image_url", image_url: { url: "cat.png" } }]
```

**Explanation:** the text part is kept as it is. The picture keeps its `url` "cat.png", now inside `image_url`.

## Example 2

```text
INPUT:  parts = [{ type: "image", url: "a.png" }, { type: "text", text: "Hi" }]
OUTPUT: [{ type: "image_url", image_url: { url: "a.png" } }, { type: "text", text: "Hi" }]
```

**Explanation:** the order stays: the picture is still first.

## Example 3

```text
INPUT:  parts = []
OUTPUT: []
```

**Explanation:** no parts, nothing to change.
