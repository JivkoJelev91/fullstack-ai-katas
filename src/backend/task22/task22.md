# Read the Settings

**Task ID:** BACKEND-022 · **File:** `src/backend/task22/task22.ts` · **Tests:** `npm run test:backend:22`

## REQUIREMENT

Check environment variables when the app starts, so it stops with a clear message. Write `loadConfig(env)`: no `DATABASE_URL` → throw `Error("DATABASE_URL is missing")`. Return `{ port, databaseUrl }`; `port` is a number (variables are always text) and `3000` without `PORT`.

## Example 1

```text
INPUT:  env = { PORT: "8080", DATABASE_URL: "postgres://db" }
OUTPUT: { port: 8080, databaseUrl: "postgres://db" }
```

## Example 2

```text
INPUT:  env = { DATABASE_URL: "postgres://db" }
OUTPUT: { port: 3000, databaseUrl: "postgres://db" }
```

## Example 3

```text
INPUT:  env = { PORT: "8080" }
OUTPUT: throws Error("DATABASE_URL is missing")
```
