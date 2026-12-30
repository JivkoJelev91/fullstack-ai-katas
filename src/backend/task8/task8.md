# Sign a JSON Web Token (HS256)

**Task ID:** BACKEND-008 · **File:** `src/backend/task8/task8.ts` · **Tests:** `npm run test:backend:8` · **Try:** F5 or `npm run try:backend:8`

## REQUIREMENT

After login the server gives the user a signed token (a **JWT**). With the next request the token comes back, and the signature shows that the server made it and nobody changed it. This task makes the token; BACKEND-037 checks it.

Write `signToken(claims, secret, expiresInSeconds, now)`. It returns three parts joined with dots, `header.payload.signature`:

- `header`: ready in the starter as `HEADER`, already in base64url.
- `payload`: the JSON text of `{ sub, email, iat, exp }`, in this order, in base64url. `iat` (issued at) is `now` in **whole seconds**, rounded down. `exp` (expires at) is `iat + expiresInSeconds`.
- `signature`: the HMAC-SHA256 of the text `header.payload` with the `secret`, in base64url.

## What you get

- `claims`: who the user is, like `{ sub: "u1", email: "ana@example.com" }`. `sub` (subject) is the user's id.
- `secret`: a text that only the server knows.
- `expiresInSeconds`: how long the token is valid, like `3600` for one hour.
- `now`: the time now in **milliseconds**, like `Date.now()` gives it.

## Example 1

```text
INPUT:  claims           = { sub: "u1", email: "ana@example.com" }
        secret           = "s3cret"
        expiresInSeconds = 3600
        now              = 1767225600000
OUTPUT: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
```

**Explanation:** the middle part is `{"sub":"u1","email":"ana@example.com","iat":1767225600,"exp":1767229200}` in base64url. 1767225600000 ms is 1767225600 seconds, and one hour later is 1767229200.

## Example 2

```text
INPUT:  claims           = { sub: "u2", email: "bob@example.com" }
        secret           = "s3cret"
        expiresInSeconds = 900
        now              = 1767225600999
OUTPUT: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MiIsImVtYWlsIjoiYm9iQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjY1MDB9.7m-6ukY1wV156JjLP_B6H71uNPYsOnsKidVUvsJq_go"
```

**Explanation:** the 999 ms are not a whole second, so `iat` is 1767225600. `exp` is 900 seconds later: 1767226500.

## Example 3

```text
INPUT:  claims           = { sub: "u1", email: "ana@example.com" }
        secret           = "another-secret"
        expiresInSeconds = 3600
        now              = 1767225600000
OUTPUT: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.qKdCNEfRChFvwCeh7edXaxw443KTfYaaELedg1uf6Ak"
```

**Explanation:** only the secret is different from Example 1. The first two parts are the same, the signature is another one.

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:backend:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:8 2`.
