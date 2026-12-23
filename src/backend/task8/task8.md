# JSON Web Tokens (HS256)

**Task ID:** BACKEND-008 · **File:** `src/backend/task8/task8.ts` · **Tests:** `npm run test:backend:8`

## REQUIREMENT

A JWT is `header.payload.signature`, three base64url parts. header = `{"alg":"HS256","typ":"JWT"}`, payload = the claims plus `iat` (now in seconds, `Math.floor(now / 1000)`) and `exp` (`iat + expiresInSeconds`), signature = HMAC-SHA256 of `header.payload` with the secret. Use only `node:crypto`.

- `signToken(claims, secret, { expiresInSeconds, now = Date.now() })` builds the token.
- `verifyToken(token, secret, now = Date.now())` returns the payload, or `null`, never throws. Valid only if: 3 parts, `alg` is `"HS256"`, the signature matches (compare with `timingSafeEqual`, same length first), and `exp` is later than now.

## Example 1

```text
INPUT:  signToken(claims, secret, options)
        claims  = { sub: "u1", email: "ana@example.com" }
        secret  = "s3cret"
        options = { expiresInSeconds: 3600, now: 1767225600000 }
OUTPUT: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0"
```

**Explanation:** the middle part is the payload `{"sub":"u1","email":"ana@example.com","iat":1767225600,"exp":1767229200}` in base64url.

## Example 2

```text
INPUT:  verifyToken(token, secret, now)
        token  = <the token of Example 1>
        secret = "s3cret"
        now    = 1767225600000
OUTPUT: { sub: "u1", email: "ana@example.com", iat: 1767225600, exp: 1767229200 }
```

## Example 3

```text
INPUT:  verifyToken(token, secret, now)
        token  = <the token of Example 1>
        secret = "another-secret"
        now    = 1767225600000
OUTPUT: null
```

**Explanation:** another secret gives another signature. A changed payload is `null` for the same reason.

## Example 4

```text
INPUT:  verifyToken(token, secret, now)
        token  = <the token of Example 1>
        secret = "s3cret"
        now    = 1767229200000
OUTPUT: null
```

**Explanation:** now is at `exp`, so it has expired.

## Example 5

```text
INPUT:  verifyToken(token, secret, now)
        token  = "a.b.c"   (or "abc", "a.b")
        secret = "s3cret"
        now    = not given, so Date.now()
OUTPUT: null
```
