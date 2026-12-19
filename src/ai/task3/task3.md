# Send a Picture

**Task ID:** AI-003 · **File:** `src/ai/task3/task3.ts` · **Tests:** `npm run test:ai:3`
## INPUT

`parts`: a list of text parts `{ type: "text", text }` and picture parts `{ type: "image", url }`.

## OUTPUT

The same list in OpenAI's format, in the same order.

| INPUT | OUTPUT |
| --- | --- |
| `[{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }]` | `[{ type: "text", text: "What is this?" }, { type: "image_url", image_url: { url: "cat.png" } }]` |
| `[]` | `[]` |

## EXPLANATION

1. Go through `parts` with `map`.
2. A text part → return it as it is.
3. A picture part → return `{ type: "image_url", image_url: { url } }` with its `url`.
