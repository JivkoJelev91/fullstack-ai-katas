# My Conversations

**Task ID:** BACKEND-031 · **File:** `src/backend/task31/task31.ts` · **Tests:** `npm run test:backend:31` · **Server:** `npm run dev:backend:31` · **Try:** F5 or `npm run try:backend:31`

## REQUIREMENT

The left side of every chat app is a list: your conversations, the newest on top. They are in a PostgreSQL database, and you read them with **Prisma**: you call a function with an object, and Prisma writes the SQL.

There are two tables. A table is like an array of objects:

```text
User                     Conversation
id   email               id  title      userId
u1   u1@example.com      1   Recipes    u1
u2   u2@example.com      2   Party      u2
                         3   Homework   u1
```

Write the `GET /conversations` route. The id of the user who asks is in `res.locals.userId`; the starter puts it there.

- Return status `200` and only the conversations of this user. The newest is first: a newer conversation has a bigger `id`. Every item has only `id` and `title`.
- The user exists, but has no conversations → status `200` and `[]`.
- There is no such user in the table `User` → status `404` and `{ "error": "<any message>" }`.
- Any other address or method, for example `GET /conversation` → status `404` and `{ "error": "<any message>" }`. Without this, Express answers with an HTML page, and the frontend expects JSON.

## What you get

- `db`: the Prisma client. `db.conversation` and `db.user` are the two tables. The starter has an example of reading many rows and one row, with books and authors.

## Example 1

```text
INPUT:  db = users: u1, u2
             conversations: 1 "Recipes"  of u1
                            2 "Party"    of u2
                            3 "Homework" of u1
        GET /conversations   x-user-id: u1
OUTPUT: 200 [ { "id": 3, "title": "Homework" },
              { "id": 1, "title": "Recipes" } ]
```

**Explanation:** "Party" belongs to u2. "Homework" has the bigger id, so it is newer.

## Example 2

```text
INPUT:  db = users: u1, u3
             conversations: 1 "Garden" of u1
        GET /conversations   x-user-id: u3
OUTPUT: 200 []
```

**Explanation:** u3 is a user, for example one who signed up a minute ago. There is just nothing in the list yet, and that is not an error.

## Example 3

```text
INPUT:  db = users: u1, u2
             conversations: 1 "Travel" of u1
                            2 "Books"  of u2
        GET /conversations   x-user-id: u9
OUTPUT: 404 { "error": "User not found" }
```

**Explanation:** there is no u9 in the table `User`, for example because the account was deleted.

## Example 4

```text
INPUT:  db = users: u1
             conversations: 1 "Music" of u1
        GET /conversation   x-user-id: u1
        POST /conversations   x-user-id: u1
OUTPUT: 404 { "error": "Route not found" }
        404 { "error": "Route not found" }
```

**Explanation:** two requests, one after the other. The first has no `s` at the end, and the second is `POST`, but the app has only `GET`.

## See your logs

Put `console.log` anywhere in `task31.ts` and press F5, or run `npm run try:backend:31`. It sends the request of Example 1 and shows only your logs. For Example 2: `npm run try:backend:31 2`. Log what Prisma returned: in Example 1 you see two rows. `npm run test:backend:31 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:31` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `GET http://localhost:3000/conversations`, `x-user-id: u1` | `200` and the list of Example 1 |
| `GET http://localhost:3000/conversations`, `x-user-id: u3` | `200 []` |
| `GET http://localhost:3000/conversations`, `x-user-id: u9` | `404 { "error": "..." }` |
| `GET http://localhost:3000/conversation`, `x-user-id: u1` | `404 { "error": "..." }` |
| `POST http://localhost:3000/conversations`, `x-user-id: u1` | `404 { "error": "..." }` |
| `GET http://localhost:3000/conversations`, no header | `401 { "error": "Unauthorized" }` (ready in the starter) |
