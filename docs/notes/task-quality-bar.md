# task-quality-bar

> What every task in AI-Engineer must meet before the user sees it, because they kept losing time on broken specs and tests (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Every INPUT/OUTPUT example in a task's .md must exist in its tests with exactly the same data. The .md must state every rule the tests check, on that page ("same as EXPRESS-011" is not enough). Examples must not contain confusing extra fields without saying why. Check everything with a working solution outside the project before saying it is ready. A rule must be written as a sentence in REQUIREMENT, not only visible in one example row (EXPRESS-014, 2026-12-06: "private/team are always present, 0 when none" was only in the no-notes row, and 6 of 8 tests failed on it). Every task .md keeps a "How to check your work" section with the dev command and the auth header.

**Why:** on 2026-12-04 the user said they spend their time on my mistakes in specs and tests instead of on the task, and that the same tasks had been "fixed" about five times.
**How to apply:** when creating or changing a task, compare .md and tests line by line, and fix the whole class of problem, not only the spot the user points at.

**Example numbers must all be different** (BASIC-002, 2026-12-18): the example used 1000000 tokens and price 1 everywhere, so the user could not see which number came from which field, and a constant (1000000 = "prices are per 1 million") was never named next to the formula. Use different values for every field, and say where every constant comes from. When the user doesn't understand a spec, fix the cause once and keep the spec short; piling on extra explanations made it worse and cost an hour.
