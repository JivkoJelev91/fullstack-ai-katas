# API Keys

**Task ID:** BACKEND-010 · **Level:** 1 · **File:** `src/backend/task10/task10.ts` · **Tests:** `npm run test:backend:10`

An API key is like a password. You never save the key itself, only its **hash**. From a hash nobody can get the key back.

## Explanation

A **hash** is made from a text, and the same text always gives the same hash. You can't go back from the hash to the text.

In Node, `createHash("sha256")` makes it: `update` gets the text, and `digest("hex")` returns the hash.

## findUser(key, users)

**REQUIREMENT:** `users` is a `Map`: hash of the key → user id. Make the hash of `key` and return its user, or `null` if there is none.

`users` has the hash of `"sk_ann"` → `"ann"`:

| INPUT | OUTPUT |
| --- | --- |
| `findUser("sk_ann", users)` | `"ann"` |
| `findUser("sk_wrong", users)` | `null` |
