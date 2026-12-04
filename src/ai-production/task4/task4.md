# May We Release It

**Task ID:** AIOPS-004 · **Level:** 1 · **File:** `src/ai-production/task4/task4.ts` · **Tests:** `npm run test:aiops:4`

Before a new prompt goes to the users, compare its scores with the old ones. A small drop is fine, a big one stops the release.

## whatDropped(before, after, allowed)

**REQUIREMENT:** Return the names of the scores that dropped by **more** than `allowed`.

**INPUT:**

```ts
before:  { correct: 90, polite: 80, short: 70 }
after:   { correct: 85, polite: 78, short: 95 }
allowed: 2
```

**OUTPUT:** `["correct"]`

**Why:** `correct` dropped by 5, `polite` by 2 (allowed), and `short` is better.
