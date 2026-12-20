# May We Release It

**Task ID:** AIOPS-004 · **File:** `src/ai-production/task4/task4.ts` · **Tests:** `npm run test:aiops:4`

## REQUIREMENT

Before a new prompt goes out, compare its scores with the old ones. Write `whatDropped(before, after, allowed)`: return the names of the scores that dropped by more than `allowed`.

## Example 1

```text
INPUT:  before  = { correct: 90, polite: 80, short: 70 }
        after   = { correct: 85, polite: 78, short: 95 }
        allowed = 2
OUTPUT: ["correct"]
```

**Explanation:** correct dropped by 5; polite by 2, which is allowed; short got better.
