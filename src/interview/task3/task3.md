# Most Asked Questions

**Task ID:** INT-003 · **File:** `src/interview/task3/task3.ts` · **Tests:** `npm run test:interview:3`

## REQUIREMENT

Write `topQuestions(questions, count)`: return the `count` most asked questions in lower case, the most asked first; upper/lower case is the same question. Equally often → the one asked first comes first.

## Example 1

```text
INPUT:  questions = ["Price?", "Delivery?", "price?", "Returns?"], count = 2
OUTPUT: ["price?", "delivery?"]
```

**Explanation:** price? 2 times; delivery? and returns? once each, and delivery? came first.
