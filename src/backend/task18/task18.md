# Answers with Citations

**Task ID:** BACKEND-018 · **File:** `src/backend/task18/task18.ts` · **Tests:** `npm run test:backend:18` · **Try:** F5 or `npm run try:backend:18`

## REQUIREMENT

The model writes `[1]` or `[2]` after a fact; you show which documents these are. Write `citedSources(answer, sources)`: return the sources the answer uses, in the order they first appear, each once. `[1]` is the first source. `[0]` and a number bigger than the count of sources have no source: ignore them (the model sometimes invents one). Use a regex with `matchAll`; write `\[` and `\]` for real brackets.

## Example 1

```text
INPUT:  answer = "Dogs walk [2]. Cats sleep [1]. Dogs bark [2].", sources = ["cats.md", "dogs.md"]
OUTPUT: ["dogs.md", "cats.md"]
```

**Explanation:** [2] comes first; the second [2] is not added again.

## Example 2

```text
INPUT:  answer = "Maybe [2] or [7].", sources = ["cats.md", "dogs.md"]
OUTPUT: ["dogs.md"]
```

**Explanation:** there is no source 7.

## Example 3

```text
INPUT:  answer = "No idea.", sources = ["cats.md", "dogs.md"]
OUTPUT: []
```

**Explanation:** no `[number]` in the answer.

## Example 4

```text
INPUT:  answer = "Both [1][2].", sources = ["cats.md", "dogs.md"]
OUTPUT: ["cats.md", "dogs.md"]
```

**Explanation:** two citations next to each other are two citations.

## Example 5

```text
INPUT:  answer = "There is no [0].", sources = ["cats.md", "dogs.md"]
OUTPUT: []
```

**Explanation:** `[1]` is the first source, so `[0]` has no source.

## See your logs

Put `console.log` anywhere in `task18.ts`, then run `npm run try:backend:18` (or open `task18.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:backend:18 2`.
