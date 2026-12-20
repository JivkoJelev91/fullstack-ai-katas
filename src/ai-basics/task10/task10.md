# Who Can Read What

**Task ID:** BASIC-010 · **File:** `src/ai-basics/task10/task10.ts` · **Tests:** `npm run test:basics:10` · **Try:** F5 or `npm run try:basics:10`

## REQUIREMENT

Write `documentsByUser(users, documents, access)`. An assistant must never answer from a document the user is not allowed to read. One `access` row means: this user can read this document.

Return an object: every user id is a key, and its value is the titles this user can read, in the order of the `access` rows. A user without any row gets `[]`. No users → `{}`. Every id in `access` exists in `users` and `documents`.

## INPUT

`users`: `{ id }` items. `documents`: `{ id, title }` items. `access`: `{ userId, documentId }` rows.

## OUTPUT

`{ <user id>: [<titles>] }`.

## EXPLANATION

### Example

```text
INPUT:  users     = [ { id: "u1" }, { id: "u2" }, { id: "u3" } ]
        documents = [ { id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" } ]
        access    = [ { userId: "u1", documentId: "d1" },
                      { userId: "u2", documentId: "d1" },
                      { userId: "u1", documentId: "d2" } ]
OUTPUT: { u1: ["Prices", "Salaries"], u2: ["Prices"], u3: [] }
```

Rows 1 and 3 are for `u1`: d1 is "Prices", d2 is "Salaries", in that order. Row 2 is for `u2`: "Prices". No row is for `u3`, so it gets `[]`.

## See your logs

Open `task10.ts` and press **F5**. It calls `documentsByUser` once, with the example above, and shows only your `console.log`.
