# Don't Wait Forever

**Task ID:** AI-002 · **File:** `src/ai/task2/task2.ts` · **Tests:** `npm run test:ai:2` · **Try:** F5 or `npm run try:ai:2`

## REQUIREMENT

Write `withTimeout(answer, ms)`. Sometimes the model doesn't answer at all. Wait for the answer at most `ms` milliseconds; after that, stop waiting and throw `Error("Too slow")`. If the answer comes in time, return it right away. If it fails in time, throw its own error. `Promise.race([a, b])` finishes with whichever promise is ready first: its value, or its error.

## Example 1

```text
INPUT:  answer = "Hi" after 1 ms, ms = 50
OUTPUT: "Hi" (right away, not after 50 ms)
```

**Explanation:** the answer is ready after 1 ms, before the 50 ms run out, so it wins.

## Example 2

```text
INPUT:  answer never comes, ms = 50
OUTPUT: throws Error("Too slow")
```

**Explanation:** after 50 ms there is still no answer, so the time limit wins.

## Example 3

```text
INPUT:  answer fails with Error("Down") after 1 ms, ms = 50
OUTPUT: throws Error("Down")
```

**Explanation:** the answer finished first, with an error, so its own error is thrown.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:ai:2` (or open `task2.ts` and press **F5**). It calls `withTimeout` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ai:2 2`.
