# Sign Up

**Task ID:** BACKEND-032 · **File:** `src/backend/task32/task32.ts` · **Tests:** `npm run test:backend:32` · **Server:** `npm run dev:backend:32` · **Try:** F5 or `npm run try:backend:32`

## REQUIREMENT

Write `POST /users`: save a new user with `email` and `passwordHash`. `hashPassword(password)` in the starter gives the hash.

- Saved → `201` and `{ "email": "<the email>" }`.
- `email` or `password` is missing or empty → `400` and `{ "error": "<any message>" }`.
- The email is taken → `409` and `{ "error": "<any message>" }`, also when two requests come at the same moment.

The database refuses a taken email by itself: the column `email` is `@unique`.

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
