# task-spec-style

> Task specs must be short and clear like the user's React tasks; no over-specified production edge cases (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Write task specs short and clear: about one screen, with tables for fields, endpoints, validation and errors. State who sets each field (server or client), say explicitly that any npm library is allowed. Give an example for every operation (each endpoint or function: POST, GET, PATCH, DELETE…) and for each error case, showing the exact request and the exact output the tests expect. The user asked for this on 2026-10-29. Every task must be easy to read and not overcomplicated. Describe each endpoint once. Don't mix POST and PATCH rules together.

The scope must match the level. At Level 1, leave out extras such as 415/405 handling, error-precedence order, "report every invalid field" and lock rules, and save them for later levels.

Don't test input/option validation that just throws `RangeError` for out-of-range config values. That was the most common source of noise in the old tasks.

Structure each endpoint/function as **REQUIREMENT** / **INPUT** / **OUTPUT** (plus error examples), with those exact labels. Explain anything the starter provides (e.g. the `tasks` Map storage and how to use it) and say who creates server-generated values. Keep code OUT of the .md: requirements are plain words. Put helper code/usage (Map methods, `randomUUID()` import, `new Date().toISOString()`) as comments/imports in the starter .ts instead (user request 2026-10-29). The user asked "how would I know this?" when they weren't explained (2026-10-29). Keep ONE version of a spec; don't make edits nobody asked for, and when the user only asks a question, answer it without changing files.

On 2026-10-30 the user said it took two days to get one POST right because of hidden traps, and asked for HackerRank-style tasks: short, clear, "easy task, easy requirement, easy fix". So at Level 1: one endpoint per task (CRUD split into EXPRESS-001..004), about 4–7 tests, every default and server-set value shown in an example (e.g. a request without priority and its output), no rule that is only discoverable from a failing test, and the starter must not set traps (e.g. per-request values placed outside the handler). Starters do the plumbing (express.json(), storage Map, seeding) so only the task logic is left.

**Why:** on 2026-10-29 the user rejected the original EXPRESS-001 spec (175 lines) as too long, unclear and too hard. Their complaints: it never said where id, createdAt and updatedAt came from, never said whether body-parser was allowed, and mixed the POST and PATCH rules together. They pointed to the React tasks they had shared as the model. On 2026-10-29 all 32 tasks were rewritten in this style. Option-validation tests and production-detail extras were removed, and in Express 1–3 the scope was reduced.
**How to apply:** follow this for every new task, and when reworking existing ones. See [[coding-practice-repo-conventions]].
