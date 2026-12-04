# Read the Settings

**Task ID:** BACKEND-022 · **Level:** 1 · **File:** `src/backend/task22/task22.ts` · **Tests:** `npm run test:backend:22`

Settings like the database address come from environment variables. Check them when the app starts, so it stops with a clear message and not later with a strange error.

## loadConfig(env)

**REQUIREMENT:**

1. If `DATABASE_URL` is missing, throw `Error("DATABASE_URL is missing")`.
2. Return `port` (a number, `3000` if `PORT` is missing) and `databaseUrl`.

Environment variables are always text: `PORT` is `"8080"`, not `8080`.

| INPUT | OUTPUT |
| --- | --- |
| `{ PORT: "8080", DATABASE_URL: "postgres://db" }` | `{ port: 8080, databaseUrl: "postgres://db" }` |
| `{ DATABASE_URL: "postgres://db" }` | `{ port: 3000, databaseUrl: "postgres://db" }` |
| `{ PORT: "8080" }` | throws `Error("DATABASE_URL is missing")` |
