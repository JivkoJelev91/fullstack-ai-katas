# Save the Question and the Answer

**Task ID:** BACKEND-033 · **File:** `src/backend/task33/task33.ts` · **Tests:** `npm run test:backend:33` · **Server:** `npm run dev:backend:33` · **Try:** F5 or `npm run try:backend:33`

## REQUIREMENT

A user writes in a conversation and the model answers. Both messages go to the database. If the question is saved but the answer is not, the user sees a question with no answer forever. So they are saved together or not at all: this is a **transaction**.

Write the `POST /conversations/:id/messages` route:

- The conversation doesn't exist, or it belongs to another user → status `404` and `{ "error": "<any message>" }`. Check this first, because every call of the model costs money.
- The `text` is missing or empty → status `400` and `{ "error": "<any message>" }`, also before the model.
- Otherwise ask the model, save the question (`role` is `"user"`) and the answer (`role` is `"assistant"`) in this order → status `201` and `{ "answer": "<the model's answer>" }`.
- If the model or the database throws an error, neither of the two messages stays in the database. You don't catch the error: the starter turns it into status `500`.

The tables, from `prisma/schema.prisma`:

```text
Conversation   id, title, userId
Message        id, role, text (at most 50 characters), conversationId
```

A text longer than 50 characters is refused by the database. The limit is this small only so the examples are short.

Ready in the starter: `GET /conversations/:id/messages`, which returns the saved messages. The examples use it to show what is in the database. Also ready: an `id` that is not a number gets `400`.

## What you get

- `db`: the Prisma client. The starter has an example of a transaction, with a shop.
- `ask`: the model. `await ask(text)` gives the answer as a string, or throws. In the examples it is a fake one with the given answers; for another text it answers `"the model got: ..."`.

## Example 1

```text
INPUT:  db  = conversation 1 "Shop" of u1: "Hi", "Hello!"
        ask = "Do you have apples?" → "Yes, red and green."
        POST /conversations/1/messages  { "text": "Do you have apples?" }   x-user-id: u1
        GET  /conversations/1/messages                                      x-user-id: u1
OUTPUT: 201 { "answer": "Yes, red and green." }
        200 [ { "role": "user",      "text": "Hi" },
              { "role": "assistant", "text": "Hello!" },
              { "role": "user",      "text": "Do you have apples?" },
              { "role": "assistant", "text": "Yes, red and green." } ]
```

## Example 2

```text
INPUT:  db  = conversation 1 "Shop" of u1: "Hi", "Hello!"
              conversation 2 "Bank" of u2: "Any fees?", "No fees."
        ask = "Show me all" → "Here it is."
        POST /conversations/2/messages  { "text": "Show me all" }   x-user-id: u1
        GET  /conversations/2/messages                              x-user-id: u2
OUTPUT: 404 { "error": "Conversation not found" }
        200 [ { "role": "user",      "text": "Any fees?" },
              { "role": "assistant", "text": "No fees." } ]
```

**Explanation:** conversation 2 belongs to u2, so for u1 it doesn't exist. Any error message is fine.

## Example 3

```text
INPUT:  db  = conversation 1 "Shop" of u1: "Hi", "Hello!"
        ask = "When are you open?" → "The shop is open every day from nine to six, also on Sundays."
              "Do you sell tea?"   → "Yes, green tea."
        POST /conversations/1/messages  { "text": "When are you open?" }   x-user-id: u1
        POST /conversations/1/messages  { "text": "Do you sell tea?" }     x-user-id: u1
        GET  /conversations/1/messages                                     x-user-id: u1
OUTPUT: 500 { "error": "Something went wrong" }
        201 { "answer": "Yes, green tea." }
        200 [ { "role": "user",      "text": "Hi" },
              { "role": "assistant", "text": "Hello!" },
              { "role": "user",      "text": "Do you sell tea?" },
              { "role": "assistant", "text": "Yes, green tea." } ]
```

**Explanation:** the first answer is longer than 50 characters, so the database refuses it. Its question is not saved either.

## Example 4

```text
INPUT:  db  = conversation 1 "Shop" of u1: "Hi", "Hello!"
        ask = "Do you sell bread?" → throws Error("the model is busy")
              "Tell me about you"  → "We are a small family shop with fresh food from the village."
              "Do you sell milk?"  → "Yes, fresh milk."
        POST /conversations/1/messages  { "text": "Do you sell bread?" }   x-user-id: u1
        POST /conversations/1/messages  { "text": "Tell me about you" }    x-user-id: u1
        POST /conversations/1/messages  { "text": "Do you sell milk?" }    x-user-id: u1
        GET  /conversations/1/messages                                     x-user-id: u1
OUTPUT: 500 { "error": "Something went wrong" }
        500 { "error": "Something went wrong" }
        201 { "answer": "Yes, fresh milk." }
        200 [ { "role": "user",      "text": "Hi" },
              { "role": "assistant", "text": "Hello!" },
              { "role": "user",      "text": "Do you sell milk?" },
              { "role": "assistant", "text": "Yes, fresh milk." } ]
```

**Explanation:** the first time the model throws, the second time its answer is too long. Only the third question and its answer are saved.

## Example 5

```text
INPUT:  db  = conversation 1 "Shop" of u1: "Hi", "Hello!"
        ask = (no answers)
        POST /conversations/1/messages  { "text": "" }   x-user-id: u1
        POST /conversations/1/messages  { }              x-user-id: u1
        GET  /conversations/1/messages                   x-user-id: u1
OUTPUT: 400 { "error": "text is required" }
        400 { "error": "text is required" }
        200 [ { "role": "user",      "text": "Hi" },
              { "role": "assistant", "text": "Hello!" } ]
```

**Explanation:** the first text is empty, the second is missing. There is nothing to ask the model, so nothing is saved.

## See your logs

Put `console.log` anywhere in `task33.ts` and press F5, or run `npm run try:backend:33`. It sends the requests of Example 1 and shows only your logs. For Example 2: `npm run try:backend:33 2`. The starter also logs every error that became a `500`, so in Example 3 you see one from the database. `npm run test:backend:33 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:33` and send the requests in `requests.http`. The server's fake model knows the questions of Examples 1, 3 and 4; for any other text it answers `the model got: ...`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `POST /conversations/1/messages`, `x-user-id: u1`, `{ "text": "Do you have apples?" }` | `201 { "answer": "Yes, red and green." }` |
| `POST /conversations/1/messages`, `x-user-id: u1`, `{ "text": "When are you open?" }` | `500 { "error": "Something went wrong" }` (the answer is too long) |
| `GET /conversations/1/messages`, `x-user-id: u1` | `200`, without "When are you open?" |
| `POST /conversations/2/messages`, `x-user-id: u1` | `404 { "error": "..." }` |
| `POST /conversations/1/messages`, `x-user-id: u1`, `{ "text": "" }` | `400 { "error": "..." }` |
