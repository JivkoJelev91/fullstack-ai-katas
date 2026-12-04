# Answers with Citations

**Task ID:** BACKEND-018 · **Level:** 1 · **File:** `src/backend/task18/task18.ts` · **Tests:** `npm run test:backend:18`

The model writes `[1]` or `[2]` after a fact. You show the user which documents these are.

## Explanation

The numbers are inside a text, so you look for them with a regex. `matchAll` finds every match, not only the first one.

In a regex, `[` and `]` have a special meaning. To find the real ones, write `\[` and `\]`.

## citedSources(answer, sources)

**REQUIREMENT:** Return the sources that the answer uses, in the order they appear. `[1]` is the first source. Every source appears once. Ignore a number that has no source, because the model sometimes invents one.

`sources` is `["cats.md", "dogs.md"]`:

| INPUT: answer | OUTPUT |
| --- | --- |
| `Dogs walk [2]. Cats sleep [1]. Dogs bark [2].` | `["dogs.md", "cats.md"]` |
| `Maybe [2] or [7].` | `["dogs.md"]` |
| `No idea.` | `[]` |
