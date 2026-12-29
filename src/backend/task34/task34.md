# Load a Long Conversation

**Task ID:** BACKEND-034 · **File:** `src/backend/task34/task34.ts` · **Tests:** `npm run test:backend:34` · **Server:** `npm run dev:backend:34` · **Try:** F5 or `npm run try:backend:34`

## REQUIREMENT

Finish `GET /conversations/:id/messages`: return a long conversation in pages of 3 messages (`PAGE_SIZE`), the smallest `id` first.

- `?after=5` → only messages with an `id` bigger than 5. Without it → from the first message.
- Return `{ messages, next }`. Every message is `{ id, text }`. `next` is the `id` of the last message in the page, or `null` when no more messages come after it.
- `after` is not a whole number, or is smaller than 0 → `400` and `{ "error": "<any message>" }`.

## What you get

- `db`: the Prisma client. `db.message` is the table with the messages: `id`, `text`, `conversationId`. The starter has an example with books.
- `conversationId`: the `id` of the conversation, the number in the address: `2` in `/conversations/2/messages`. Already read from the request.
- `after`: the `id` of the last message the app already has, like `5` in `?after=5`. Already read from the request, `0` when it is missing. You check it.
- `x-user-id`: the header with the `id` of the user who asks, like `u1`. The starter already checks that the conversation belongs to this user.

## Example 1

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Bank", userId: "u2" },
                    { id: 2, title: "Trip", userId: "u1" } ]
  messages = [ { id: 1, text: "Hi", conversationId: 1 },
               { id: 2, text: "Hello!", conversationId: 1 },
               { id: 3, text: "Where to?", conversationId: 2 },
               { id: 4, text: "Rome", conversationId: 2 },
               { id: 5, text: "When?", conversationId: 2 },
               { id: 6, text: "In May", conversationId: 2 },
               { id: 7, text: "How long?", conversationId: 2 },
               { id: 8, text: "A week", conversationId: 2 },
               { id: 9, text: "Nice", conversationId: 2 } ]

INPUT:  GET /conversations/2/messages   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 3, "text": "Where to?" }, { "id": 4, "text": "Rome" }, { "id": 5, "text": "When?" } ],
              "next": 5 }
```

**Explanation:** there are more messages after 5, so `next` is 5. The app sends it back as `?after=5`.

## Example 2

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Bank", userId: "u2" },
                    { id: 2, title: "Trip", userId: "u1" } ]
  messages = [ { id: 1, text: "Hi", conversationId: 1 },
               { id: 2, text: "Hello!", conversationId: 1 },
               { id: 3, text: "Where to?", conversationId: 2 },
               { id: 4, text: "Rome", conversationId: 2 },
               { id: 5, text: "When?", conversationId: 2 },
               { id: 6, text: "In May", conversationId: 2 },
               { id: 7, text: "How long?", conversationId: 2 },
               { id: 8, text: "A week", conversationId: 2 },
               { id: 9, text: "Nice", conversationId: 2 } ]

INPUT:  GET /conversations/2/messages?after=5   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 6, "text": "In May" }, { "id": 7, "text": "How long?" }, { "id": 8, "text": "A week" } ],
              "next": 8 }
```

**Explanation:** the app already has the messages up to 5, so it gets the next three. Message 9 comes after them, so `next` is 8.

## Example 3

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Bank", userId: "u2" },
                    { id: 2, title: "Trip", userId: "u1" } ]
  messages = [ { id: 1, text: "Hi", conversationId: 1 },
               { id: 2, text: "Hello!", conversationId: 1 },
               { id: 3, text: "Where to?", conversationId: 2 },
               { id: 4, text: "Rome", conversationId: 2 },
               { id: 5, text: "When?", conversationId: 2 },
               { id: 6, text: "In May", conversationId: 2 },
               { id: 7, text: "How long?", conversationId: 2 },
               { id: 8, text: "A week", conversationId: 2 },
               { id: 9, text: "Nice", conversationId: 2 } ]

INPUT:  GET /conversations/2/messages?after=8   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 9, "text": "Nice" } ],
              "next": null }
```

**Explanation:** message 9 is the last one.

## Example 4

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Lunch", userId: "u1" },
                    { id: 2, title: "Work", userId: "u1" } ]
  messages = [ { id: 1, text: "Pizza?", conversationId: 1 },
               { id: 2, text: "Yes", conversationId: 1 },
               { id: 3, text: "At one", conversationId: 1 },
               { id: 4, text: "Ready?", conversationId: 2 },
               { id: 5, text: "Almost", conversationId: 2 } ]

INPUT:  GET /conversations/1/messages   x-user-id: u1
OUTPUT: 200 { "messages": [ { "id": 1, "text": "Pizza?" }, { "id": 2, "text": "Yes" }, { "id": 3, "text": "At one" } ],
              "next": null }
```

**Explanation:** the page is full, but the conversation has exactly 3 messages. Message 4 is from another conversation.

## Example 5

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Lunch", userId: "u1" },
                    { id: 2, title: "Work", userId: "u1" } ]
  messages = [ { id: 1, text: "Pizza?", conversationId: 1 },
               { id: 2, text: "Yes", conversationId: 1 },
               { id: 3, text: "At one", conversationId: 1 },
               { id: 4, text: "Ready?", conversationId: 2 },
               { id: 5, text: "Almost", conversationId: 2 } ]

INPUT:  GET /conversations/1/messages?after=abc   x-user-id: u1
OUTPUT: 400 { "error": "Invalid after" }
```

**Explanation:** `abc` is not a number, so it can't be the `id` of a message. Any error message is fine.

## Example 6

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Lunch", userId: "u1" },
                    { id: 2, title: "Work", userId: "u1" } ]
  messages = [ { id: 1, text: "Pizza?", conversationId: 1 },
               { id: 2, text: "Yes", conversationId: 1 },
               { id: 3, text: "At one", conversationId: 1 },
               { id: 4, text: "Ready?", conversationId: 2 },
               { id: 5, text: "Almost", conversationId: 2 } ]

INPUT:  GET /conversations/1/messages?after=1.5   x-user-id: u1
OUTPUT: 400 { "error": "Invalid after" }
```

**Explanation:** `1.5` is a number, but not a whole one, so it can't be the `id` of a message.

## Example 7

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Lunch", userId: "u1" },
                    { id: 2, title: "Work", userId: "u1" } ]
  messages = [ { id: 1, text: "Pizza?", conversationId: 1 },
               { id: 2, text: "Yes", conversationId: 1 },
               { id: 3, text: "At one", conversationId: 1 },
               { id: 4, text: "Ready?", conversationId: 2 },
               { id: 5, text: "Almost", conversationId: 2 } ]

INPUT:  GET /conversations/1/messages?after=-1   x-user-id: u1
OUTPUT: 400 { "error": "Invalid after" }
```

**Explanation:** no `id` is smaller than 0.

## See your logs

Put `console.log` anywhere in `task34.ts` and press F5, or run `npm run try:backend:34`. It sends the request of Example 1 once and shows your logs and `OUTPUT`, the response of your route. For Example 2: `npm run try:backend:34 2`. Log what Prisma returned, before you make the response. `npm run test:backend:34 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:34` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `GET /conversations/2/messages`, `x-user-id: u1` | `200`, messages 3, 4, 5 and `"next": 5` |
| `GET /conversations/2/messages?after=5`, `x-user-id: u1` | `200`, messages 6, 7, 8 and `"next": 8` |
| `GET /conversations/2/messages?after=8`, `x-user-id: u1` | `200`, message 9 and `"next": null` |
| `GET /conversations/1/messages`, `x-user-id: u1` | `404 { "error": "Conversation not found" }` (ready in the starter) |
| `GET /conversations/2/messages?after=abc`, `x-user-id: u1` | `400 { "error": "..." }` |
