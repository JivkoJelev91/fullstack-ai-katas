# Send a Picture

**Task ID:** AI-003 · **Level:** 1 · **File:** `src/ai/task3/task3.ts` · **Tests:** `npm run test:ai:3`

A message can have text and pictures. Every provider wants them in its own format.

## toOpenAI(parts)

**REQUIREMENT:** Change every part to the format of OpenAI, in the same order:

| Your part | OpenAI's part |
| --- | --- |
| `{ type: "text", text: "Hi" }` | the same |
| `{ type: "image", url: "cat.png" }` | `{ type: "image_url", image_url: { url: "cat.png" } }` |

**INPUT:**

```ts
[ { type: "text", text: "What is this?" }, { type: "image", url: "cat.png" } ]
```

**OUTPUT:**

```ts
[ { type: "text", text: "What is this?" }, { type: "image_url", image_url: { url: "cat.png" } } ]
```
