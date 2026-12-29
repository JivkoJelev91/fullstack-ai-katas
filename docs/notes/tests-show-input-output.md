# tests-show-input-output

> Every test result must show INPUT and OUTPUT, also for tests that call a function directly (not HTTP) (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Every test must print INPUT and OUTPUT in the results (terminal and plan page), not only HTTP tests. A bare "Not implemented: X" without the input is not enough.

**Why:** the user can't tell which case failed without seeing what went in and what came out.

**How to apply:** it is automatic: HTTP requests via tests/support/record-requests.ts; calls of exported functions, classes and objects of src/ via tests/support/log-calls.ts + log-calls-plugin.ts (wired in vitest.config.ts); for PGlite the rows the test puts in are `DATABASE before the call`, the rows it reads are `TABLE after the call`, and the database itself is shown as `db`. A test that only reads a file must push its own INPUT line to globalThis.testLog (see tests/backend/task23.test.ts). Related: [[task-quality-bar]]

**EXPECTED (2026-12-12):** the user kept asking "what does this test expect?". Now: `expectStatus`/`expectError` (tests/support/http.ts) add an `EXPECTED:` line; a request with no answer shows `OUTPUT: no response …` (record-requests.ts logs at send time); a timeout prints `EXPECTED: <test name>`; `not.toHaveBeenCalled` failures print Expected/Received with the calls (reporter.ts). Give mocks a `.mockName("verify")` so the name shows. Never `git stash` to compare runs: it hides the user's solution while tests run.
INPUT must name every piece of data of the test, also what is missing: a request without headers prints `(no headers)`. On a timeout, EXPECTED is built from the test name ("returns 401 …" → `status 401, body { "error": ... }`), so test names must start with "returns <status>".

**No `- Expected + Received` diff** (user, 2026-12-21: "what are you adding, what are you subtracting?"): a failed test prints `EXPECTED ->` with the whole expected value under it, then `RECEIVED ->` with the whole received value, as plain code without `-` and `+` (reporter.ts).
