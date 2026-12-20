# API Keys

**Task ID:** BACKEND-010 · **File:** `src/backend/task10/task10.ts` · **Tests:** `npm run test:backend:10`

## REQUIREMENT

An API key is never saved, only its hash (the same text always gives the same hash, and you can't go back). Write `findUser(key, users)`: `users` is a `Map` hash → user id. Hash `key` with `createHash("sha256").update(key).digest("hex")` and return its user, or `null`.

`users` in every example has the hash of `"sk_ann"` → `"ann"`.

## Example 1

```text
INPUT:  key = "sk_ann"
OUTPUT: "ann"
```

## Example 2

```text
INPUT:  key = "sk_wrong"
OUTPUT: null
```
