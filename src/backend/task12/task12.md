# Chat Endpoint

**Task ID:** BACKEND-012 · **File:** `src/backend/task12/task12.ts` · **Tests:** `npm run test:backend:12` · **Server:** `npm run dev:backend:12`

## INPUT

`messages`: the conversation so far. `content`: the user's new text. `llm`: the model.

## OUTPUT

The model's answer. `messages` now also has the new question and the answer at the end.

INPUT: `content` = `"And in winter?"`, `messages` =

```ts
[{ role: "user", content: "Where should I go?" }, { role: "assistant", content: "Lisbon." }]
```

The model answers `"Tenerife."`. OUTPUT: `"Tenerife."`, and `messages` is now

```ts
[{ role: "user", content: "Where should I go?" }, { role: "assistant", content: "Lisbon." },
 { role: "user", content: "And in winter?" },     { role: "assistant", content: "Tenerife." }]
```

## EXPLANATION

1. `push` `{ role: "user", content }` into `messages`.
2. Call the model with all of `messages` (the model remembers nothing, so it needs the whole conversation).
3. `push` `{ role: "assistant", content: answer.text }` and return `answer.text`.

## Try it by hand

`npm run dev:backend:12`, then send the requests from `requests.http` in this order. The fake model answers with how many messages it got.

| INPUT | OUTPUT |
| --- | --- |
| `POST http://localhost:3000/messages` `{ "content": "Where should I go?" }` | `200` `{ "reply": "I saw 1 message(s)." }` |
| `POST http://localhost:3000/messages` `{ "content": "And in winter?" }` | `200` `{ "reply": "I saw 3 message(s)." }` |
