# tasks-teach-without-help

> The user wants to learn from tasks alone, so a task explains one new thing in words, never with code that is the solution under other names (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

A task must be solvable without asking Claude. It has an "Explanation" part in words (what the thing is, why it exists, what the needed functions do), then one thing to write in short numbered steps. Everything already learned is done in the starter. No example code that can be copied into the solution. Don't remove topics or reduce the number of tasks; one or two harder ones per stage are welcome, with every rule written down.

**Why:** on 2026-12-04 the user said the tasks feel like building a project from zero instead of learning. I then added worked code examples, and they said: "explanation, not solutions".
**How to apply:** before the user reaches a long task, split it or pre-write the parts that are not new. Don't change a task they are solving. See [[task-quality-bar]].

**Known constants go in the starter** (user, 2026-12-18): a fixed fact the task gives (e.g. `const TOKENS_PER_PRICE = 1_000_000; // prices are for 1 million tokens` in BASIC-002) is declared in the starter with a clear name and a comment, so the user doesn't have to discover or name it. Check every new or not-yet-solved starter for such numbers.
