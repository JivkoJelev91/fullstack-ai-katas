# Send a Picture

**Task ID:** AI-003 · **File:** `src/ai/task3/task3.ts` · **Tests:** `npm run test:ai:3` · **Try:** F5 or `npm run try:ai:3`

## REQUIREMENT

A message to a model can have several parts: text and pictures. Our app keeps a part as `{ type: "text", text }` or `{ type: "image", url }`, but OpenAI's API wants a picture in another shape. Write `toOpenAI(parts)`: it returns the parts in the same order, text parts unchanged, and every picture `{ type: "image", url }` turned into `{ type: "image_url", image_url: { url } }`.

## Example 1

```text
INPUT:  parts = [{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }]
OUTPUT: [{ type: "text", text: "What is this?" }, { type: "image_url", image_url: { url: "cat.png" } }]
```

**Explanation:** the text part is kept as it is. The picture gets `type: "image_url"`, and its `url` "cat.png" moves inside `image_url`.

## Example 2

```text
INPUT:  parts = [{ type: "image", url: "a.png" }, { type: "text", text: "Hi" }]
OUTPUT: [{ type: "image_url", image_url: { url: "a.png" } }, { type: "text", text: "Hi" }]
```

**Explanation:** the order stays: the picture was first, so it is still first.

## Example 3

```text
INPUT:  parts = []
OUTPUT: []
```

**Explanation:** no parts, so the result is an empty array.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:ai:3` (or open `task3.ts` and press **F5**). It calls `toOpenAI` once, with Example 1, and shows only your `console.log`. The tests call it once per test, so there you see your log 6 times. For another example, add its number: `npm run try:ai:3 2`.
