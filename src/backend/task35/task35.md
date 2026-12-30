# Delete a Conversation

**Task ID:** BACKEND-035 · **File:** `src/backend/task35/task35.ts` · **Tests:** `npm run test:backend:35` · **Server:** `npm run dev:backend:35` · **Try:** F5 or `npm run try:backend:35`

## REQUIREMENT

A user deletes a conversation. Two things can go wrong: they delete someone else's conversation, or its messages stay in the database without a conversation. The database takes care of the messages: with `onDelete: Cascade` it deletes them together with their conversation. You take care of the owner.

Finish `DELETE /conversations/:id`: delete the conversation with this `id`, only if it belongs to the user who asks.

- Deleted → `200` and `{ "left": <what is left in the database> }`.
- It doesn't exist or belongs to another user → `404` and `{ "error": "<any message>", "left": <what is left in the database> }`. Nothing is deleted.

## What you get

- `db`: the Prisma client. `db.conversation` is the table with the conversations: `id`, `title`, `userId`. The starter has an example of deleting, with products.
- `id`: the `id` of the conversation to delete, the number in the address: `1` in `/conversations/1`. Already read from the request.
- `userId`: the `id` of the user who asks, like `"u1"`. It comes from the header `x-user-id`. Already read from the request.
- `countRows()`: ready in the starter. `await countRows()` gives `<what is left in the database>`: how many conversations and how many messages, of all users.

## Example 1

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Recipes", userId: "u1" },
                    { id: 2, title: "Travel", userId: "u1" } ]
  messages = [ { id: 1, conversationId: 1 },
               { id: 2, conversationId: 1 },
               { id: 3, conversationId: 1 },
               { id: 4, conversationId: 2 },
               { id: 5, conversationId: 2 } ]

INPUT:  DELETE /conversations/1   x-user-id: u1
OUTPUT: 200 { "left": { "conversations": 1, "messages": 2 } }
```

**Explanation:** "Recipes" is deleted, and its 3 messages went with it. "Travel" and its 2 messages are left.

## Example 2

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Recipes", userId: "u1" },
                    { id: 2, title: "Travel", userId: "u1" } ]
  messages = [ { id: 1, conversationId: 1 },
               { id: 2, conversationId: 1 },
               { id: 3, conversationId: 1 },
               { id: 4, conversationId: 2 },
               { id: 5, conversationId: 2 } ]

INPUT:  DELETE /conversations/2   x-user-id: u2
OUTPUT: 404 { "error": "Conversation not found", "left": { "conversations": 2, "messages": 5 } }
```

**Explanation:** conversation 2 "Travel" belongs to u1, so for u2 it doesn't exist. Everything is still there: 2 conversations and 3 + 2 messages.

## Example 3

```text
DATABASE before the request:
  conversations = [ { id: 1, title: "Recipes", userId: "u1" },
                    { id: 2, title: "Travel", userId: "u1" } ]
  messages = [ { id: 1, conversationId: 1 },
               { id: 2, conversationId: 1 },
               { id: 3, conversationId: 1 },
               { id: 4, conversationId: 2 },
               { id: 5, conversationId: 2 } ]

INPUT:  DELETE /conversations/9   x-user-id: u1
OUTPUT: 404 { "error": "Conversation not found", "left": { "conversations": 2, "messages": 5 } }
```

**Explanation:** there is no conversation 9, so nothing is deleted.

## See your logs

Put `console.log` anywhere in `task35.ts` and press F5, or run `npm run try:backend:35`. It sends the request of Example 1 once and shows your logs and `OUTPUT`, the response of your route. For Example 2: `npm run try:backend:35 2`. Log what Prisma gives back after the delete. `npm run test:backend:35 2` runs only test 2 (= Example 2).

## Try it by hand

These are the three examples on a real port, with the same database and the same responses. Run `npm run dev:backend:35` and send the requests in `requests.http`. Every request starts again from the database of the examples, so the same request always gives the same response.

| Request you send | Response you get |
|---|---|
| `DELETE http://localhost:3000/conversations/1`, `x-user-id: u1` (Example 1) | `200 { "left": { "conversations": 1, "messages": 2 } }` |
| `DELETE http://localhost:3000/conversations/2`, `x-user-id: u2` (Example 2) | `404 { "error": "Conversation not found", "left": { "conversations": 2, "messages": 5 } }` |
| `DELETE http://localhost:3000/conversations/9`, `x-user-id: u1` (Example 3) | `404 { "error": "Conversation not found", "left": { "conversations": 2, "messages": 5 } }` |
