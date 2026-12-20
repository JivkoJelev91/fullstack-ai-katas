# Join Two Searches

**Task ID:** RAG-003 · **File:** `src/rag/task3/task3.ts` · **Tests:** `npm run test:rag:3`

## REQUIREMENT

Search by words finds exact names, search by meaning finds similar texts; together they are best. Write `joinResults(byWords, byMeaning)`: both are id lists, best first. Every id gets points for its place in a list: 1st = `1`, 2nd = `1/2`, 3rd = `1/3` …; an id in both lists gets the sum. Return all ids once, most points first.

## Example 1

```text
INPUT:  byWords = ["a", "b", "c"], byMeaning = ["c", "a"]
OUTPUT: ["a", "c", "b"]
```

**Explanation:** a = 1 + 1/2 = 1.5, c = 1/3 + 1 = 1.33, b = 1/2.
