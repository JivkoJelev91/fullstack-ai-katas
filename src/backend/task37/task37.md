# Check a JSON Web Token

**Task ID:** BACKEND-037 · **File:** `src/backend/task37/task37.ts` · **Tests:** `npm run test:backend:37` · **Try:** F5 or `npm run try:backend:37`

## REQUIREMENT

A user sends a token (a **JWT**) with every request. Everybody can read what is in a token and change it, so the server first checks the **signature**: it makes the right one again with its secret and compares the two.

Write `verifyToken(token, secret, now)`. It returns the token's payload, or `null` when the token is not good. A token is good when:

- `readToken` can read it (it gives `null` for a text that is not a token);
- its signature is the same as the right one. Compare them with `timingSafeEqual`, and only when they have the same `length`: with different lengths it throws;
- it has not expired: `now` is **before** `exp`. `exp` is in seconds, `now` is in milliseconds.

## What you get

- `token`: the text that the user sent, `header.payload.signature`.
- `secret`: the text that only the server knows.
- `now`: the time now in milliseconds, like `Date.now()` gives it.

Ready in the starter:

- `readToken(token)`: takes the token apart and gives `{ payload, signature }`, or `null`.
- `rightSignature(token, secret)`: the signature that this token must have.

## Example 1

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: { sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 }
```

**Explanation:** the signature is right and the token is valid for one more hour, so you get its payload.

## Example 2

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "another-secret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** with another secret the right signature is another one, so this token was not made with it.

## Example 3

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** someone changed `sub` from `"u1"` to `"admin"` in the token of Example 1. The signature is still the one for `"u1"`, so it doesn't match.

## Example 4

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767229199000
OUTPUT: { sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 }
```

**Explanation:** `now` is 1767229199 seconds and `exp` is 1767229200: one more second.

## Example 5

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767229200000
OUTPUT: null
```

**Explanation:** `now` is exactly at `exp`, not before it, so the token has expired.

## Example 6

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** the signature was cut: it is 3 bytes, and the right one is 32. Different lengths can't be the same signature, and `timingSafeEqual` would throw.

## Example 7

```text
INPUT:  token  = "abc"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** `"abc"` is not a token, so `readToken` gives `null`.

## See your logs

Put `console.log` anywhere in `task37.ts`, then run `npm run try:backend:37` (or open `task37.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:37 2`.
