# tasks-teach-without-help

> The user wants to learn from tasks alone, so a task explains one new thing in words, never with code that is the solution under other names (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

A task must be solvable without asking Claude. Its EXPLANATION is examples with INPUT/OUTPUT and why (see [[task-quality-bar]]), never code steps. Everything already learned is done in the starter. No example code that can be copied into the solution. Don't remove topics or reduce the number of tasks; one or two harder ones per stage are welcome, with every rule written down.

**Why:** on 2026-12-04 the user said the tasks feel like building a project from zero instead of learning. I then added worked code examples, and they said: "explanation, not solutions".
**How to apply:** before the user reaches a long task, split it or pre-write the parts that are not new. Don't change a task they are solving. See [[task-quality-bar]].

**Known constants go in the starter** (user, 2026-12-18): a fixed fact the task gives (e.g. `const TOKENS_PER_PRICE = 1_000_000; // prices are for 1 million tokens` in BASIC-002) is declared in the starter with a clear name and a comment, so the user doesn't have to discover or name it. Check every new or not-yet-solved starter for such numbers.

**Boilerplate is already in the function** (user, 2026-12-20): lines that in real work come from a package and that you would copy from its docs (`llm.complete({ model, maxTokens, messages })` above all, an SDK client setup, an Express call like `res.type("text/event-stream")`) are written in the starter, inside the function that needs them, with a short comment. The user writes only the main logic. Knowing the pattern matters, searching for the exact call does not. Plain JavaScript (`Promise`, `setTimeout`, `for await`, `JSON.parse`) is not boilerplate: the user writes it (user, 2026-12-20). REQUIREMENT says those lines are already in the starter. So that no test passes with the empty solution, the starter still has `throw new Error("Not implemented: ...")` where the user's part goes.
