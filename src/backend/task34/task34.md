# Load a Long Conversation

**Task ID:** BACKEND-034 · **File:** `src/backend/task34/task34.ts` · **Tests:** `npm run test:backend:34` · **Server:** `npm run dev:backend:34` · **Try:** F5 or `npm run try:backend:34`

## REQUIREMENT

A conversation can have thousands of messages, so the app loads them in pages. It remembers the `id` of the last message on the screen and asks for the ones after it. This `id` is called a **cursor**.

Write the end of the `GET /conversations/:id/messages` route:

- Return at most 3 messages (`PAGE_SIZE` in the starter), from the oldest to the newest. The older message has the smaller `id`.
- `?after=5` in the address means: only messages with an `id` bigger than 5. Without it the page starts from the first message.
- The response is `{ messages, next }`. Every message is `{ id, text }`. `next` is the `id` of the last message in this page, or `null` when the conversation has no more messages after it. With `null` the app hides the "Load more" button.
- `after` is not a whole number, or it is smaller than 0 → status `400` and `{ "error": "<any message>" }`.

The ids are shared by all conversations, so one conversation can start from `id` 3.

Ready in the starter: the check that the conversation belongs to the user (`404`), and `after` turned into a number: `0` when it is missing, `NaN` when it is not a number.

## What you get

- `db`: the Prisma client. `db.message` is the table with the messages: `id`, `text`, `conversationId`. The starter has an example with books.

## Example 1

```text
INPUT:  db = conversation 1 "Bank" of u2: messages 1 "Hi", 2 "Hello!"
             conversation 2 "Trip" of u1: messages 3 "Where to?", 4 "Rome", 5 "When?", 6 "In May", 7 "How long?", 8 "A week", 9 "Nice"
        GET /conversations/2/messages   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 3, "text": "Where to?" }, { "id": 4, "text": "Rome" }, { "id": 5, "text": "When?" } ],
              "next": 5 }
```

**Explanation:** there are more messages after 5, so `next` is 5. The app sends it back as `?after=5`.

## Example 2

```text
INPUT:  db = same as Example 1
        GET /conversations/2/messages?after=5   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 6, "text": "In May" }, { "id": 7, "text": "How long?" }, { "id": 8, "text": "A week" } ],
              "next": 8 }
```

## Example 3

```text
INPUT:  db = same as Example 1
        GET /conversations/2/messages?after=8   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 9, "text": "Nice" } ],
              "next": null }
```

**Explanation:** message 9 is the last one.

## Example 4

```text
INPUT:  db = conversation 1 "Lunch" of u1: messages 1 "Pizza?", 2 "Yes", 3 "At one"
             conversation 2 "Work"  of u1: messages 4 "Ready?", 5 "Almost"
        GET /conversations/1/messages   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 1, "text": "Pizza?" }, { "id": 2, "text": "Yes" }, { "id": 3, "text": "At one" } ],
              "next": null }
```

**Explanation:** the page is full, but the conversation has exactly 3 messages. Message 4 is from another conversation.

## Example 5

```text
INPUT:  db = same as Example 4
        GET /conversations/1/messages?after=abc   x-user-id: u1
        GET /conversations/1/messages?after=1.5   x-user-id: u1
        GET /conversations/1/messages?after=-1    x-user-id: u1
OUTPUT: 400 { "error": "Invalid after" }
        400 { "error": "Invalid after" }
        400 { "error": "Invalid after" }
```

**Explanation:** three requests, one after the other. None of the three can be the `id` of a message.

## See your logs

Put `console.log` anywhere in `task34.ts` and press F5, or run `npm run try:backend:34`. It sends the requests of Example 1 and shows only your logs. For Example 2: `npm run try:backend:34 2`. Log what Prisma returned, before you make the response. `npm run test:backend:34 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:34` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `GET /conversations/2/messages`, `x-user-id: u1` | `200`, messages 3, 4, 5 and `"next": 5` |
| `GET /conversations/2/messages?after=5`, `x-user-id: u1` | `200`, messages 6, 7, 8 and `"next": 8` |
| `GET /conversations/2/messages?after=8`, `x-user-id: u1` | `200`, message 9 and `"next": null` |
| `GET /conversations/1/messages`, `x-user-id: u1` | `404 { "error": "Conversation not found" }` (ready in the starter) |
| `GET /conversations/2/messages?after=abc`, `x-user-id: u1` | `400 { "error": "..." }` |
