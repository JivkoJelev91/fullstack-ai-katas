# Who Can Read What

**Task ID:** BASIC-010 · **Level:** 1 · **File:** `src/ai-basics/task10/task10.ts` · **Tests:** `npm run test:basics:10`

An AI assistant must never answer from a document the user is not allowed to read. One user can read many documents, and one document can be read by many users. The `access` array connects them: one row = one user can read one document.

## documentsByUser(users, documents, access)

**REQUIREMENT:** Return an object. Every user id is a key, and the value is the list of titles this user can read, in the order of the `access` rows. A user without access gets `[]`. Every id in `access` exists.

**INPUT:**

```
users:     [ { id: "u1" }, { id: "u2" }, { id: "u3" } ]
documents: [ { id: "d1", title: "Prices" }, { id: "d2", title: "Salaries" } ]
access:    [ { userId: "u1", documentId: "d1" },
             { userId: "u2", documentId: "d1" },
             { userId: "u1", documentId: "d2" } ]
```

**OUTPUT:**

```
{ u1: ["Prices", "Salaries"], u2: ["Prices"], u3: [] }
```

**Why:** rows 1 and 3 are for u1, row 2 is for u2, and no row is for u3.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:10`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:10`, your logs are under every test, in the lines that start with `LOG:`.
