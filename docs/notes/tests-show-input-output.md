# tests-show-input-output

> Every test result must show INPUT and OUTPUT, also for tests that call a function directly (not HTTP) (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Every test must print INPUT and OUTPUT in the results (terminal and plan page), not only HTTP tests. A bare "Not implemented: X" without the input is not enough.

**Why:** the user can't tell which case failed without seeing what went in and what came out.

**How to apply:** it is automatic: HTTP requests via tests/support/record-requests.ts; calls of exported functions, classes and objects of src/ via tests/support/log-calls.ts + log-calls-plugin.ts (wired in vitest.config.ts); PGlite db.query/exec too. A test that only reads a file must push its own INPUT line to globalThis.testLog (see tests/backend/task23.test.ts). Related: [[task-quality-bar]]
