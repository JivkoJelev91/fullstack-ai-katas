# Busy Hours

**Task ID:** INT-004 · **File:** `src/interview/task4/task4.ts` · **Tests:** `npm run test:interview:4`

## REQUIREMENT

Write `busyHours(meetings)`: a meeting is `[start, end]`. Join meetings that overlap or touch, and return the busy times in order. The input can be in any order; don't change it.

## Example 1

```text
INPUT:  meetings = [[9, 11], [10, 12]]
OUTPUT: [[9, 12]]
```

**Explanation:** they overlap.

## Example 2

```text
INPUT:  meetings = [[9, 10], [10, 11]]
OUTPUT: [[9, 11]]
```

**Explanation:** they touch.

## Example 3

```text
INPUT:  meetings = [[14, 15], [9, 10]]
OUTPUT: [[9, 10], [14, 15]]
```

**Explanation:** free time between them; the result is in order.

## Example 4

```text
INPUT:  meetings = [[9, 17], [10, 11]]
OUTPUT: [[9, 17]]
```

**Explanation:** one is inside the other.
