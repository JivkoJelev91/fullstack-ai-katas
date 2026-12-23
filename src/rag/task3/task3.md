# Join Two Searches

**Task ID:** RAG-003 · **File:** `src/rag/task3/task3.ts` · **Tests:** `npm run test:rag:3` · **Try:** F5 or `npm run try:rag:3`

## REQUIREMENT

Search by words finds exact names, search by meaning finds similar texts; together they are best. Write `joinResults(byWords, byMeaning)`: both are lists of document ids, the best first.

- Every id gets points for its place in a list: 1st place = `1`, 2nd = `1/2`, 3rd = `1/3`, and so on.
- An id that is in both lists gets the sum of its two points.
- Return every id once, the most points first.

## Example 1

```text
INPUT:  byWords = ["a", "b", "c"], byMeaning = ["c", "a"]
OUTPUT: ["a", "c", "b"]
```

**Explanation:** a = 1 + 1/2 = 1.5, c = 1/3 + 1 = 1.33, b = 1/2 = 0.5.

## Example 2

```text
INPUT:  byWords = ["a", "b", "c"], byMeaning = ["b"]
OUTPUT: ["b", "a", "c"]
```

**Explanation:** b = 1/2 + 1 = 1.5, a = 1, c = 1/3.

## Example 3

```text
INPUT:  byWords = ["a", "b"], byMeaning = ["a", "b"]
OUTPUT: ["a", "b"]
```

**Explanation:** a = 1 + 1 = 2, b = 1/2 + 1/2 = 1. Every id is returned once.

## Example 4

```text
INPUT:  byWords = ["a"], byMeaning = []
OUTPUT: ["a"]
```

**Explanation:** the search by meaning found nothing, so only a, with 1.

## Example 5

```text
INPUT:  byWords = [], byMeaning = ["x", "y"]
OUTPUT: ["x", "y"]
```

**Explanation:** x = 1, y = 1/2.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:rag:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:rag:3 2`.
