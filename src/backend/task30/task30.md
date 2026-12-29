# The Same List with Prisma

**Task ID:** BACKEND-030 · **File:** `src/backend/task30/task30.ts` · **Tests:** `npm run test:backend:30` · **Try:** F5 or `npm run try:backend:30`

## REQUIREMENT

In BACKEND-004 you wrote the list of conversations in SQL. In many TypeScript projects simple queries go through an **ORM**: a library that writes the SQL for you. It also knows your tables, so a wrong column name is an error in the editor, before you run anything. The ORM here is **Prisma**.

Write `listConversations(db, userId)`: return `{ title, messages }` for every conversation of `userId`, sorted by `title` from A to Z. `messages` is how many messages the conversation has, and `0` when it has none. Write it with Prisma, without SQL.

Prisma knows the tables from the file `prisma/schema.prisma`. These two are ready:

```prisma
model Conversation {
  id       Int       @id @default(autoincrement())
  userId   String
  title    String
  messages Message[]   // not a column: the messages that point to this conversation
}

model Message {
  id             Int          @id @default(autoincrement())
  text           String
  conversationId Int
  conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
}
```

## What you get

- `db`: the Prisma client. Every table is a property with a small first letter: `db.conversation`. `await db.conversation.findMany({ ... })` gives an array of rows, as objects.
- `userId`: the user whose conversations you return, for example `"u1"`.

What you can write inside `findMany({ ... })`, shown on a table of books:

| Part | What it does | On books |
| --- | --- | --- |
| `where` | keeps only the rows with this value | `where: { publishedYear: 1894 }` |
| `orderBy` | sorts: `"asc"` is A to Z, `"desc"` is Z to A | `orderBy: { isbn: "desc" }` |
| `select` | which columns you get | `select: { isbn: true }` |

The starter has one whole example that also counts connected rows with `_count`.

## Example 1

```text
DATABASE before the call:
  conversations = [ { id: 1, title: "Recipes", userId: "u1" },
                    { id: 2, title: "Homework", userId: "u1" },
                    { id: 3, title: "Party", userId: "u2" } ]
  messages = [ { id: 1, conversationId: 1 },
               { id: 2, conversationId: 1 },
               { id: 3, conversationId: 1 },
               { id: 4, conversationId: 2 },
               { id: 5, conversationId: 3 },
               { id: 6, conversationId: 3 } ]

INPUT:  userId = "u1"
OUTPUT: [ { title: "Homework", messages: 1 }, { title: "Recipes", messages: 3 } ]
```

**Explanation:** "Party" belongs to `u2`, so it is not there. Homework comes before Recipes.

## Example 2

```text
DATABASE before the call:
  conversations = [ { id: 1, title: "Travel", userId: "u1" },
                    { id: 2, title: "Books", userId: "u1" },
                    { id: 3, title: "Music", userId: "u1" } ]
  messages = [ { id: 1, conversationId: 1 },
               { id: 2, conversationId: 1 },
               { id: 3, conversationId: 3 },
               { id: 4, conversationId: 3 },
               { id: 5, conversationId: 3 },
               { id: 6, conversationId: 3 } ]

INPUT:  userId = "u1"
OUTPUT: [ { title: "Books", messages: 0 }, { title: "Music", messages: 4 }, { title: "Travel", messages: 2 } ]
```

**Explanation:** "Books" has no messages but stays, with 0.

## Example 3

```text
DATABASE before the call:
  conversations = [ { id: 1, title: "Garden", userId: "u1" } ]
  messages = [ { id: 1, conversationId: 1 } ]

INPUT:  userId = "u3"
OUTPUT: []
```

**Explanation:** `u3` has no conversations.

## See your logs

Put `console.log` anywhere in `task30.ts`, then run `npm run try:backend:30` (or open `task30.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. Log what `findMany` gives you: its objects don't have the shape of OUTPUT yet. For another example, add its number: `npm run try:backend:30 2`.

If the editor doesn't know `db.conversation`, run `npm run db:generate` once: it makes the types from `prisma/schema.prisma`.
