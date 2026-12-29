# Who Can Read What

**Task ID:** BASIC-010 · **File:** `src/ai-basics/task10/task10.ts` · **Tests:** `npm run test:basics:10` · **Try:** F5 or `npm run try:basics:10`

## REQUIREMENT

An assistant must never answer from a document the user can't read. One `access` row means: this user can read this document. Write `documentsByUser(users, documents, access)`: return an object with every user id as a key and the titles they can read as the value, in the order of the `access` rows. A user without rows gets `[]`; no users → `{}`.

## Example 1

```text
INPUT:  users     = [ { id: "u1" }, { id: "u2" }, { id: "u3" } ]
        documents = [ { id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" } ]
        access    = [ { userId: "u1", documentId: "d1" },
                      { userId: "u2", documentId: "d1" },
                      { userId: "u1", documentId: "d2" } ]
OUTPUT: { u1: ["Prices", "Salaries"], u2: ["Prices"], u3: [] }
```

**Explanation:** rows 1 and 3 are `u1` (d1, d2), row 2 is `u2` (d1), nothing for `u3`.

## Example 2

```text
INPUT:  users     = [ { id: "u1" }, { id: "u2" }, { id: "u3" } ]
        documents = [ { id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" } ]
        access    = [ { userId: "u1", documentId: "d2" },
                      { userId: "u1", documentId: "d1" } ]
OUTPUT: { u1: ["Salaries", "Prices"], u2: [], u3: [] }
```

**Explanation:** the titles follow the order of the `access` rows (d2 first), not the order of `documents`.

## Example 3

```text
INPUT:  users     = [ { id: "u1" }, { id: "u2" }, { id: "u3" } ]
        documents = [ { id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" } ]
        access    = []
OUTPUT: { u1: [], u2: [], u3: [] }
```

**Explanation:** no rows: every user still has a key, with `[]`.

## Example 4

```text
INPUT:  users = [], documents = [ { id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" } ], access = []
OUTPUT: {}
```

**Explanation:** no users, so no keys.

## See your logs

Put `console.log` anywhere in `task10.ts`, then run `npm run try:basics:10` (or open `task10.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:10 2`.
