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

## Try it by hand

Run `npm run dev:backend:12` and wait for `BACKEND-012 running on http://localhost:3000`. It has a fake model (no API key) that answers with the number of messages it got, so you can see the whole conversation is sent. The terminal prints what the model got. `console.log` prints in the server's terminal, not in the response.

The same requests are in `requests.http`. Send them in this order; the server remembers the conversation until it restarts:

| INPUT | What happens | OUTPUT |
| --- | --- | --- |
| `POST http://localhost:3000/messages` `{ "content": "Where should I go?" }` | the model gets 1 message | `200` `{ "reply": "I saw 1 message(s)." }` |
| `POST http://localhost:3000/messages` `{ "content": "And in winter?" }` | the model gets the 2 old messages and the new one | `200` `{ "reply": "I saw 3 message(s)." }` |
