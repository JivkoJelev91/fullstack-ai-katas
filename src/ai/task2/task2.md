# Don't Wait Forever

**Task ID:** AI-002 · **File:** `src/ai/task2/task2.ts` · **Tests:** `npm run test:ai:2` · **Try:** F5 or `npm run try:ai:2`

## REQUIREMENT

Sometimes the model never answers, and your user would wait forever. Write `withTimeout(text, answerAfterMs, ms)`: if the model answers before `ms` milliseconds, return its text; otherwise throw `Error("Too slow")`.

Two things are ready in the starter, and both finish later:

- `answer`: the model's answer. It finishes with `text` after `answerAfterMs` milliseconds, or never if `answerAfterMs` is `null`.
- `timer`: it fails with `Error("Too slow")` after `ms` milliseconds.

Your part is one line: wait for whichever of the two finishes first. `await Promise.race([a, b])` does that: it gives the value of the first one, or throws its error.

## Example 1

```text
INPUT:  text = "Hi", answerAfterMs = 1, ms = 1000
OUTPUT: "Hi"
```

**Explanation:** `answer` finishes after 1 ms, `timer` after 1000 ms. `answer` is first.

## Example 2

```text
INPUT:  text = "Hello", answerAfterMs = null, ms = 50
OUTPUT: throws Error("Too slow")
```

**Explanation:** the model never answers, so `timer` is first, after 50 ms.

## Example 3

```text
INPUT:  text = "Bye", answerAfterMs = 100, ms = 20
OUTPUT: throws Error("Too slow")
```

**Explanation:** `timer` finishes after 20 ms, before `answer` (100 ms).

## Example 4

```text
INPUT:  text = "Ok", answerAfterMs = 10, ms = 100
OUTPUT: "Ok"
```

**Explanation:** `answer` finishes after 10 ms, before `timer` (100 ms).

## See your logs

Put `console.log` in `task2.ts`, then run `npm run try:ai:2` (or press **F5** in `task2.ts`): it runs Example 1. Another example: `npm run try:ai:2 2`. `console.log(text, answerAfterMs, ms)` shows the INPUT. `console.log(answer)` shows `Promise { <pending> }`, because it has not finished yet.
