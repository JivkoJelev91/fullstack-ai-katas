# Chat Endpoint

**Task ID:** BACKEND-012 · **Level:** 1 · **File:** `src/backend/task12/task12.ts` · **Tests:** `npm run test:backend:12`

The model remembers nothing, so every call sends the whole conversation. The endpoint `POST /messages` is done and calls your function.

## sendMessage(messages, content, llm)

**REQUIREMENT:**

1. Add `{ role: "user", content }` to `messages`.
2. Call the model with all `messages`.
3. Add the answer to `messages` as `{ role: "assistant", content: <the answer> }`.
4. Return the answer.

**INPUT:** `content` is `"And in winter?"`, and `messages` is

```ts
[ { role: "user", content: "Where should I go?" }, { role: "assistant", content: "Lisbon." } ]
```

**OUTPUT:** the model answers `"Tenerife."`, so the function returns `"Tenerife."`, and `messages` is now

```ts
[ { role: "user", content: "Where should I go?" }, { role: "assistant", content: "Lisbon." },
  { role: "user", content: "And in winter?" },     { role: "assistant", content: "Tenerife." } ]
```
