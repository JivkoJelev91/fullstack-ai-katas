# Answers with Citations

**Task ID:** BACKEND-018 · **File:** `src/backend/task18/task18.ts` · **Tests:** `npm run test:backend:18`

## REQUIREMENT

The model writes `[1]` or `[2]` after a fact; you show which documents these are. Write `citedSources(answer, sources)`: return the sources the answer uses, in the order they first appear, each once. `[1]` is the first source. Ignore a number without a source (the model sometimes invents one). Use a regex with `matchAll`; write `\[` and `\]` for real brackets.

## Example 1

```text
INPUT:  answer  = "Dogs walk [2]. Cats sleep [1]. Dogs bark [2]."
        sources = ["cats.md", "dogs.md"]
OUTPUT: ["dogs.md", "cats.md"]
```

**Explanation:** [2] comes first; the second [2] is not added again.

## Example 2

```text
INPUT:  answer = "Maybe [2] or [7].", sources = same as Example 1
OUTPUT: ["dogs.md"]
```

**Explanation:** there is no source 7.

## Example 3

```text
INPUT:  answer = "No idea.", sources = same as Example 1
OUTPUT: []
```
