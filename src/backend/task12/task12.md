# Chat Endpoint

**Task ID:** BACKEND-012 · **File:** `src/backend/task12/task12.ts` · **Tests:** `npm run test:backend:12` · **Try:** F5 or `npm run try:backend:12` · **Server:** `npm run dev:backend:12` · **Real model:** `npm run dev:backend:12 real`

## REQUIREMENT

A model remembers nothing between calls, so every time it must get the whole chat plus the new message. Write `buildChat(messages, content)`: return all of `messages` in the same order, and at the end the new message `{ role: "user", content }`. `content` goes in as it is, spaces included.

## Example 1

```text
INPUT:  messages = [ { role: "user", content: "Where should I go?" },
                     { role: "assistant", content: "Lisbon." } ]
        content  = "And in winter?"
OUTPUT: [ { role: "user", content: "Where should I go?" },
          { role: "assistant", content: "Lisbon." },
          { role: "user", content: "And in winter?" } ]
```

**Explanation:** the 2 old messages stay first. "And in winter?" is added last with `role: "user"`, because the person wrote it.

## Example 2

```text
INPUT:  messages = [], content = "Hi"
OUTPUT: [ { role: "user", content: "Hi" } ]
```

**Explanation:** the chat is empty, so there is only the new message.

## Example 3

```text
INPUT:  messages = [ { role: "assistant", content: "Hello! How can I help?" } ]
        content  = "Book a table for two"
OUTPUT: [ { role: "assistant", content: "Hello! How can I help?" },
          { role: "user", content: "Book a table for two" } ]
```

**Explanation:** the chat starts with the model's greeting; the new message still goes last.

## Example 4

```text
INPUT:  messages = [ { role: "user", content: "One pizza, please" },
                     { role: "assistant", content: "Which one?" },
                     { role: "user", content: "Margherita" },
                     { role: "assistant", content: "Anything else?" } ]
        content  = "A cola"
OUTPUT: [ { role: "user", content: "One pizza, please" },
          { role: "assistant", content: "Which one?" },
          { role: "user", content: "Margherita" },
          { role: "assistant", content: "Anything else?" },
          { role: "user", content: "A cola" } ]
```

**Explanation:** all 4 old messages stay in order, then "A cola".

## Example 5

```text
INPUT:  messages = [ { role: "assistant", content: "Is that all?" } ], content = "  ok?  "
OUTPUT: [ { role: "assistant", content: "Is that all?" },
          { role: "user", content: "  ok?  " } ]
```

**Explanation:** `content` is not changed: the spaces stay.

## See your logs

Put `console.log` anywhere in `task12.ts`, then run `npm run try:backend:12` (or open `task12.ts` and press **F5**). It calls `buildChat` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:backend:12 2`.

## Try it by hand

Not part of the task. `npm run dev:backend:12` starts a chat server that uses your `buildChat`; in `requests.http` click **Send Request** on the first request, then on the second. The fake model answers with how many messages it got:

| Request you send | Response you get |
|---|---|
| `POST /messages` `{ "content": "Where should I go?" }` | `200 { "reply": "I saw 1 message(s)." }` |
| `POST /messages` `{ "content": "And in winter?" }` | `200 { "reply": "I saw 3 message(s)." }` |

**With a real model:** add `real` at the end: `npm run dev:backend:12 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The server prints which model answers at the first request; without Ollama it is the fake one.
