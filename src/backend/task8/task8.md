# JSON Web Tokens (HS256)

**Task ID:** BACKEND-008 · **File:** `src/backend/task8/task8.ts` · **Tests:** `npm run test:backend:8` · **Try:** F5 or `npm run try:backend:8`

## REQUIREMENT

A JWT is `header.payload.signature`, three base64url parts. header = `{"alg":"HS256","typ":"JWT"}`, payload = the claims plus `iat` (now in seconds, `Math.floor(now / 1000)`) and `exp` (`iat + expiresInSeconds`), signature = HMAC-SHA256 of `header.payload` with the secret. Use only `node:crypto`.

- `signToken(claims, secret, { expiresInSeconds, now = Date.now() })` builds the token.
- `verifyToken(token, secret, now = Date.now())` returns the payload, or `null`, never throws. Valid only if: 3 parts, `alg` is `"HS256"`, the signature matches (compare with `timingSafeEqual`, same length first), and `exp` is later than now.

## Example 1: `signToken`

```text
INPUT:  claims  = { sub: "u1", email: "ana@example.com" }
        secret  = "s3cret"
        options = { expiresInSeconds: 3600, now: 1767225600000 }
OUTPUT: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
```

**Explanation:** the middle part is the payload `{"sub":"u1","email":"ana@example.com","iat":1767225600,"exp":1767229200}` in base64url. 1767225600000 ms is 1767225600 seconds; exp = iat + 3600.

## Example 2: `verifyToken`

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: { sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 }
```

**Explanation:** a fresh token with the right secret: its payload.

## Example 3: `verifyToken`

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "another-secret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** another secret gives another signature.

## Example 4: `verifyToken`

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767229200000
OUTPUT: null
```

**Explanation:** now is exactly at `exp` (1767229200 seconds), so it has expired.

## Example 5: `verifyToken`

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767229199000
OUTPUT: { sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 }
```

**Explanation:** one second before `exp`: still valid.

## Example 6: `verifyToken`

```text
INPUT:  token  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** this is the token of Example 1 with its payload changed to `sub: "admin"`. The signature is still the old one, so it doesn't match.

## Example 7: `verifyToken`

```text
INPUT:  token  = "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.CprpeHnmgKmjJyDNs0f1wWauAoihY7tOg-93XdVQ2Ms"
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** the header of this token is `{ alg: "none", typ: "JWT" }`. Even with a right signature, only `HS256` is accepted.

## Example 8: `verifyToken`

```text
INPUT:  token = "a.b.c", secret = "s3cret", now = 1767225600000
OUTPUT: null
```

**Explanation:** three parts, but they are not JSON: return `null`, don't throw.

## Example 9: `verifyToken`

```text
INPUT:  token = "abc", secret = "s3cret", now = 1767225600000
OUTPUT: null
```

**Explanation:** not 3 parts.

## See your logs

Put `console.log` anywhere in `task8.ts`, then run `npm run try:backend:8` (or open `task8.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:8 2`.
