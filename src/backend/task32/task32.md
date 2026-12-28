# Sign Up

**Task ID:** BACKEND-032 · **File:** `src/backend/task32/task32.ts` · **Tests:** `npm run test:backend:32` · **Server:** `npm run dev:backend:32` · **Try:** F5 or `npm run try:backend:32`

## REQUIREMENT

Two people must not have an account with the same email. If your code first looks for the email and then saves, two requests at the same moment can both see "free" and both save. So the rule is in the database: the column `email` is `@unique`, and the database refuses the second row.

Write the `POST /users` route:

- Save a new user with the `email` and the `passwordHash` → status `201` and `{ "email": "<the email>" }`. The hash never goes to the client.
- The `email` or the `password` is missing or empty → status `400` and `{ "error": "<any message>" }`.
- The email is already taken → status `409` (Conflict) and `{ "error": "<any message>" }`.

When the database refuses a row, Prisma throws an error with a code. For a broken `@unique` rule the code is `"P2002"`. Any other error is not about the email, so it must go on (`throw` it again).

The table, from `prisma/schema.prisma`:

```text
User   id (made by Prisma), email @unique, passwordHash
```

Ready in the starter: `hashPassword(password)`. It gives the `passwordHash`: the password turned into text that can't be turned back.

## What you get

- `db`: the Prisma client. `db.user` is the table with the users. The starter has an example of saving a row and of the error, with products.

## Example 1

```text
INPUT:  db = users: ana@example.com
        POST /users  { "email": "ivan@example.com", "password": "green-apple-7" }
OUTPUT: 201 { "email": "ivan@example.com" }
```

## Example 2

```text
INPUT:  db = users: ana@example.com
        POST /users  { "email": "ana@example.com", "password": "blue-river-3" }
OUTPUT: 409 { "error": "This email is taken" }
```

**Explanation:** Ana already has an account with this email. Any error message is fine.

## Example 3

```text
INPUT:  db = users: ana@example.com
        two requests at the same moment:
        POST /users  { "email": "maria@example.com", "password": "old-train-5" }
        POST /users  { "email": "maria@example.com", "password": "red-window-9" }
OUTPUT: 201 { "email": "maria@example.com" }
        409 { "error": "This email is taken" }
```

**Explanation:** Maria clicked two times. The database saves one row and refuses the other. In the examples looking for a user takes 50 ms, like with a real database, so two searches at the same moment both find nothing.

## Example 4

```text
INPUT:  db = users: ana@example.com
        POST /users  { "email": "petar@example.com" }
        POST /users  { "email": "", "password": "tall-tree-2" }
OUTPUT: 400 { "error": "email and password are required" }
        400 { "error": "email and password are required" }
```

**Explanation:** two requests, one after the other. The first has no password, and the email of the second is empty.

## See your logs

Put `console.log` anywhere in `task32.ts` and press F5, or run `npm run try:backend:32`. It sends the requests of Example 1 and shows only your logs. For Example 2: `npm run try:backend:32 2`. In Example 2 log the error you catch and its `code`. `npm run test:backend:32 2` runs only test 2 (= Example 2).

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:32` and send the requests in `requests.http`. The database is in memory: nothing to install, and it starts again from the example on every save.

| Request you send | Response you get |
|---|---|
| `POST /users` with `ivan@example.com` | `201 { "email": "ivan@example.com" }` |
| the same request again | `409 { "error": "..." }` |
| `POST /users` with `ana@example.com` | `409 { "error": "..." }` |
| `POST /users` with no password | `400 { "error": "..." }` |
