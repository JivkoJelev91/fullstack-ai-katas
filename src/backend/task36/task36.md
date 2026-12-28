# Count the Messages

**Task ID:** BACKEND-036 · **File:** `src/backend/task36/task36.ts` · **Tests:** `npm run test:backend:36` · **Server:** `npm run dev:backend:36` · **Try:** F5 or `npm run try:backend:36`

## REQUIREMENT

The list of conversations now also shows how many messages each conversation has.

The messages are not in the table `Conversation`. They are in a second table, `Message`, and every message has a `conversationId`: the id of the conversation it belongs to.

```text
Conversation                  Message
id  title   userId            id  text         conversationId
1   Guitar  u1                1   Message 1    1
3   Chess   u1                2   Message 2    1
                              3   Message 3    1
                              6   Message 1    3
```

Three messages point to conversation 1, so "Guitar" has 3 messages.

Finish the `GET /conversations` route:

- The query for the list is ready in the starter: the conversations of the user, the newest first. Add the number of messages to it: Prisma counts them, so you don't load the messages.
- Return every item as `{ id, title, messages }`, where `messages` is that number. Prisma puts the number inside another object, called `_count`.
- A conversation with no messages stays in the list with `0`.
- The user exists, but has no conversations → status `200` and `[]`.
- There is no such user in the table `User` → status `404` and `{ "error": "<any message>" }`.

## What you get

- `db`: the Prisma client. The starter has a whole example of counting, with authors and books.

## Example 1

```text
INPUT:  db = conversations: 1 "Guitar"  of u1, 3 messages
                            2 "Cooking" of u2, 2 messages
                            3 "Chess"   of u1, 1 message
        GET /conversations   x-user-id: u1
OUTPUT: 200 [ { "id": 3, "title": "Chess", "messages": 1 },
              { "id": 1, "title": "Guitar", "messages": 3 } ]
```

**Explanation:** one message has `conversationId` 3 and three have `conversationId` 1.

## Example 2

```text
INPUT:  db = conversations: 1 "Travel" of u1, 2 messages
                            2 "Books"  of u1, 0 messages
                            3 "Music"  of u2, 4 messages
        GET /conversations   x-user-id: u1
OUTPUT: 200 [ { "id": 2, "title": "Books", "messages": 0 },
              { "id": 1, "title": "Travel", "messages": 2 } ]
```

**Explanation:** no message points to "Books", so its number is `0`. It stays in the list.

## Example 3

```text
INPUT:  db = users: u1, u2
             conversations: 1 "Running" of u1, 2 messages
                            2 "Yoga"    of u2, 5 messages
        GET /conversations   x-user-id: u9
OUTPUT: 404 { "error": "User not found" }
```

**Explanation:** there is no u9 in the table `User`.

## Example 4

```text
INPUT:  db = users: u1, u3
             conversations: 1 "Painting" of u1, 3 messages
        GET /conversations   x-user-id: u3
OUTPUT: 200 []
```

**Explanation:** u3 is a user, but has no conversations yet.

## See your logs

Put `console.log` anywhere in `task36.ts` and press F5, or run `npm run try:backend:36`. It sends the request of Example 1 and shows only your logs. For Example 2: `npm run try:backend:36 2`. Log what Prisma returned: in Example 1 you see two rows, and where the number is. `npm run test:backend:36 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:36` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `GET http://localhost:3000/conversations`, `x-user-id: u1` | `200` and the list of Example 1 |
| `GET http://localhost:3000/conversations`, `x-user-id: u2` | `200 [{ "id": 2, "title": "Cooking", "messages": 2 }]` |
| `GET http://localhost:3000/conversations`, `x-user-id: u9` | `404 { "error": "..." }` |
| `GET http://localhost:3000/conversations`, no header | `401 { "error": "Unauthorized" }` (ready in the starter) |
