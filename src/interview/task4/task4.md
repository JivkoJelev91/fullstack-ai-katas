# Busy Hours

**Task ID:** INT-004 · **File:** `src/interview/task4/task4.ts` · **Tests:** `npm run test:interview:4` · **Try:** F5 or `npm run try:interview:4`

## REQUIREMENT

A meeting is `[start, end]`, in hours: `[9, 11]` is from 9 to 11 o'clock. Write `busyHours(meetings)`: return when the person is busy, as a list of `[start, end]`, the earliest first.

- Meetings that overlap become one busy time: `[9, 11]` and `[10, 12]` are together `[9, 12]`.
- Meetings that touch (one ends exactly when the other starts) also become one.
- `meetings` can be in any order.

## Example 1

```text
INPUT:  meetings = [[14, 15], [10, 12], [9, 11]]
OUTPUT: [[9, 12], [14, 15]]
```

**Explanation:** `[9, 11]` and `[10, 12]` overlap, so they are one busy time. From 12 to 14 the person is free.

## Example 2

```text
INPUT:  meetings = [[9, 10], [10, 11]]
OUTPUT: [[9, 11]]
```

**Explanation:** the first meeting ends at 10 and the second starts at 10: they touch.

## Example 3

```text
INPUT:  meetings = [[9, 17], [10, 11]]
OUTPUT: [[9, 17]]
```

**Explanation:** the second meeting is inside the first, so the person is busy until 17, not until 11.

## Example 4

```text
INPUT:  meetings = [[13, 15], [16, 18], [8, 9], [14, 16]]
OUTPUT: [[8, 9], [13, 18]]
```

**Explanation:** `[13, 15]` overlaps with `[14, 16]`, and that one touches `[16, 18]`: all three are one busy time.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:interview:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:4 2`.
