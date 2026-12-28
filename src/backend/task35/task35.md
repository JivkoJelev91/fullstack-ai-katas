# Delete a Conversation

**Task ID:** BACKEND-035 · **File:** `src/backend/task35/task35.ts` · **Tests:** `npm run test:backend:35` · **Server:** `npm run dev:backend:35` · **Try:** F5 or `npm run try:backend:35`

## REQUIREMENT

A user deletes a conversation from their list. Its messages must go too, or they stay in the database with no conversation. And nobody may delete the conversation of another user by typing its `id` in the address.

Write the `DELETE /conversations/:id` route:

- The conversation belongs to the user who asks → delete it, status `204` (No Content) and an empty body.
- It doesn't exist, or it belongs to another user → status `404` and `{ "error": "<any message>" }`, and nothing is deleted.
- The `id` in the address is not a whole number → status `400` and `{ "error": "<any message>" }`.

You don't delete the messages yourself. In `prisma/schema.prisma` the message points to its conversation with `onDelete: Cascade`: when the conversation is deleted, the database deletes its messages.

Ready in the starter: `GET /conversations`, the list of the user's conversations. The examples use it to show what is left.

## What you get

- `db`: the Prisma client. `db.conversation` is the table with the conversations: `id`, `title`, `userId`. The starter has an example of deleting, with products.

## Example 1

```text
INPUT:  db = conversations: 1 "Recipes" of u1, 3 messages
                            2 "Travel"  of u1, 2 messages
        DELETE /conversations/1   x-user-id: u1
        GET    /conversations     x-user-id: u1
OUTPUT: 204
        200 [ { "id": 2, "title": "Travel" } ]
```

## Example 2

```text
INPUT:  db = conversations: 1 "Music" of u1, 1 message
                            2 "Bank"  of u2, 4 messages
        DELETE /conversations/2   x-user-id: u1
        GET    /conversations     x-user-id: u2
OUTPUT: 404 { "error": "Conversation not found" }
        200 [ { "id": 2, "title": "Bank" } ]
```

**Explanation:** conversation 2 belongs to u2, so for u1 it doesn't exist. Any error message is fine.

## Example 3

```text
INPUT:  db = conversations: 1 "Garden" of u1, 2 messages
                            2 "Books"  of u1, 1 message
        DELETE /conversations/2   x-user-id: u1
        DELETE /conversations/2   x-user-id: u1
        GET    /conversations     x-user-id: u1
OUTPUT: 204
        404 { "error": "Conversation not found" }
        200 [ { "id": 1, "title": "Garden" } ]
```

**Explanation:** the second time the conversation is already gone.

## Example 4

```text
INPUT:  db = conversations: 1 "Chess" of u1, 1 message
        DELETE /conversations/abc   x-user-id: u1
        DELETE /conversations/1.5   x-user-id: u1
        GET    /conversations       x-user-id: u1
OUTPUT: 400 { "error": "Invalid id" }
        400 { "error": "Invalid id" }
        200 [ { "id": 1, "title": "Chess" } ]
```

**Explanation:** `abc` is not a number and `1.5` is not a whole number. Prisma throws an error for such an `id`, so check it before the database.

## See your logs

Put `console.log` anywhere in `task35.ts` and press F5, or run `npm run try:backend:35`. It sends the requests of Example 1 and shows only your logs. For Example 2: `npm run try:backend:35 2`. Log what Prisma gives back after the delete. `npm run test:backend:35 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:35` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `DELETE /conversations/1`, `x-user-id: u1` | `204`, empty |
| the same request again | `404 { "error": "..." }` |
| `DELETE /conversations/3`, `x-user-id: u1` | `404 { "error": "..." }` (it belongs to u2) |
| `GET /conversations`, `x-user-id: u1` | `200 [{ "id": 2, "title": "Travel" }]` |
| `DELETE /conversations/abc`, `x-user-id: u1` | `400 { "error": "..." }` |
