# Busy Hours

**Task ID:** INT-004 · **Level:** 1 · **File:** `src/interview/task4/task4.ts` · **Tests:** `npm run test:interview:4`

An assistant must find when a person is busy. Some meetings overlap.

## busyHours(meetings)

**REQUIREMENT:** A meeting is `[start, end]`. Join meetings that overlap or touch, and return the busy times in order. The input can be in any order. Don't change it.

| INPUT | OUTPUT | Why |
| --- | --- | --- |
| `[[9, 11], [10, 12]]` | `[[9, 12]]` | they overlap |
| `[[9, 10], [10, 11]]` | `[[9, 11]]` | they touch |
| `[[14, 15], [9, 10]]` | `[[9, 10], [14, 15]]` | a free hour between them |
| `[[9, 17], [10, 11]]` | `[[9, 17]]` | one is inside the other |
