# My Conversations

**Task ID:** BACKEND-031 · **File:** `src/backend/task31/task31.ts` · **Tests:** `npm run test:backend:31` · **Server:** `npm run dev:backend:31` · **Try:** F5 or `npm run try:backend:31`

## REQUIREMENT

The left side of every chat app is a list: your conversations, the newest on top, with how many messages each one has. The data is in PostgreSQL, and you read it with **Prisma**: you call a function with an object, and Prisma writes the SQL.

Write the `GET /conversations` route:

- Return only the conversations of the user who asks. Their id is in `res.locals.userId`; the starter puts it there.
- The newest is first. A newer conversation has a bigger `id`.
- Every item is `{ id, title, messages }`, where `messages` is how many messages the conversation has.

The tables, from `prisma/schema.prisma`:

```text
Conversation   id, title, userId, messages (the list of its messages)
Message        id, role, text, conversationId
```

## What you get

- `db`: the Prisma client. `db.conversation` is the table with the conversations. The starter has a whole example of a query, with authors and books.

## Example 1

```text
INPUT:  db = conversations: 1 "Recipes"  of u1, 3 messages
                            2 "Party"    of u2, 2 messages
                            3 "Homework" of u1, 1 message
        GET /conversations   x-user-id: u1
OUTPUT: 200 [ { "id": 3, "title": "Homework", "messages": 1 },
              { "id": 1, "title": "Recipes",  "messages": 3 } ]
```

**Explanation:** "Party" belongs to u2. "Homework" has the bigger id, so it is newer.

## Example 2

```text
INPUT:  db = conversations: 1 "Travel" of u1, 2 messages
                            2 "Books"  of u1, 0 messages
                            3 "Music"  of u2, 4 messages
        GET /conversations   x-user-id: u1
OUTPUT: 200 [ { "id": 2, "title": "Books",  "messages": 0 },
              { "id": 1, "title": "Travel", "messages": 2 } ]
```

**Explanation:** a conversation with no messages is in the list too, with `0`.

## Example 3

```text
INPUT:  db = conversations: 1 "Garden" of u1, 1 message
        GET /conversations   x-user-id: u3
OUTPUT: 200 []
```

**Explanation:** u3 has no conversations yet. An empty list is a normal answer, not an error.

## See your logs

Put `console.log` anywhere in `task31.ts` and press F5, or run `npm run try:backend:31`. It sends the requests of Example 1 and shows only your logs. For Example 2: `npm run try:backend:31 2`. Log what Prisma returned: in Example 1 you see two rows, before you give them the shape of OUTPUT. `npm run test:backend:31 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:31` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `GET /conversations`, `x-user-id: u1` | `200` and the list of Example 1 |
| `GET /conversations`, `x-user-id: u2` | `200 [{ "id": 2, "title": "Party", "messages": 2 }]` |
| `GET /conversations`, no header | `401 { "error": "Unauthorized" }` (ready in the starter) |
