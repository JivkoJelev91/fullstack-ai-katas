# Chat Endpoint

**Task ID:** BACKEND-012 · **File:** `src/backend/task12/task12.ts` · **Tests:** `npm run test:backend:12` · **Try:** F5 or `npm run try:backend:12` · **Server:** `npm run dev:backend:12`

## REQUIREMENT

Write `sendMessage(messages, content, llm)`. The user writes `content` in a chat. Return the model's answer.

- The model remembers nothing between calls. So it gets the whole conversation: the old `messages` and, after them, the new message `{ role: "user", content }`.
- The model is called once.
- `messages` is the conversation the server keeps between requests. When the function ends, `messages` has two more items at the end: `{ role: "user", content }` and `{ role: "assistant", content: <the answer> }`. That way the next call sends them to the model too.

`ask(llm, messages)` is ready in the starter: it sends messages to the model and returns its text.

## INPUT

`messages`: the conversation so far, items `{ role: "user" | "assistant", content }`. `content`: the user's new message. `llm`: the model; you only pass it to `ask`.

## OUTPUT

One string: the model's answer.

## EXPLANATION

### Example

```text
INPUT:  messages = [ { role: "user", content: "Where should I go?" },
                     { role: "assistant", content: "Lisbon." } ]
        content  = "And in winter?"
        the model answers "Tenerife."
OUTPUT: "Tenerife."
```

The model gets 3 messages: "Where should I go?", "Lisbon." and "And in winter?". From them it knows the question is "where should I go in winter", and it answers "Tenerife." (in the tests a fake model gives this answer).

After the call, `messages` has 4 items: the 2 old ones, `{ role: "user", content: "And in winter?" }` and `{ role: "assistant", content: "Tenerife." }`.

## See your logs

Open `task12.ts` and press **F5**. It calls `sendMessage` once, with the example above, and shows only your `console.log`.

## Try it by hand

This is not a second INPUT/OUTPUT. The function is the same; here you only watch it through the server. `npm run dev:backend:12`, then send the requests from `requests.http` in this order. The server calls `sendMessage` with `content` from the request body and sends back what the function returned, inside `{ "reply": ... }`.

The server has a different fake model from the example above: it does not answer "Tenerife.", it answers with how many messages it got. That way you see if the whole conversation reached the model.

| Request you send | `sendMessage` returns | Response you get |
| --- | --- | --- |
| `POST http://localhost:3000/messages` `{ "content": "Where should I go?" }` | `"I saw 1 message(s)."` | `200` `{ "reply": "I saw 1 message(s)." }` |
| `POST http://localhost:3000/messages` `{ "content": "And in winter?" }` | `"I saw 3 message(s)."` | `200` `{ "reply": "I saw 3 message(s)." }` |
