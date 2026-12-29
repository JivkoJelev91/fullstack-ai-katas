# Read the Settings

**Task ID:** BACKEND-022 · **File:** `src/backend/task22/task22.ts` · **Tests:** `npm run test:backend:22` · **Try:** F5 or `npm run try:backend:22`

## REQUIREMENT

Check environment variables when the app starts, so it stops with a clear message. Write `loadConfig(env)`: no `DATABASE_URL` → throw `Error("DATABASE_URL is missing")`. Return `{ port, databaseUrl }`; `port` is a number (variables are always text) and `3000` without `PORT`.

## Example 1

```text
INPUT:  env = { PORT: "8080", DATABASE_URL: "postgres://db" }
OUTPUT: { port: 8080, databaseUrl: "postgres://db" }
```

**Explanation:** `PORT` is the text "8080"; `port` is the number 8080.

## Example 2

```text
INPUT:  env = { DATABASE_URL: "postgres://db" }
OUTPUT: { port: 3000, databaseUrl: "postgres://db" }
```

**Explanation:** no `PORT` → 3000.

## Example 3

```text
INPUT:  env = { PORT: "8080" }
OUTPUT: throws Error("DATABASE_URL is missing")
```

**Explanation:** `PORT` is there, but without `DATABASE_URL` the app can't work, so it stops.

## Example 4

```text
INPUT:  env = { PORT: "65535", DATABASE_URL: "postgres://user:pass@host/db" }
OUTPUT: { port: 65535, databaseUrl: "postgres://user:pass@host/db" }
```

**Explanation:** both variables are there. `PORT` is the text `"65535"`, and `port` is the number.

## Example 5

```text
INPUT:  env = { DATABASE_URL: "a", OTHER: "x" }
OUTPUT: { port: 3000, databaseUrl: "a" }
```

**Explanation:** other variables are not in the result.

## See your logs

Put `console.log` anywhere in `task22.ts`, then run `npm run try:backend:22` (or open `task22.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:22 2`.
