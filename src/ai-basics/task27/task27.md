# Prompt A or Prompt B

**Task ID:** BASIC-027 · **File:** `src/ai-basics/task27/task27.ts` · **Tests:** `npm run test:basics:27` · **Try:** F5 or `npm run try:basics:27`

## REQUIREMENT

To prove a new prompt is better, run both on the same questions. Write `compare(cases, answerA, answerB)`: ask every question to both versions once and return `{ a, b, winner }`. `a`/`b` = how many answers are right: after `trim()`, in lower case, equal to `expected` in lower case. `winner` is `"A"`, `"B"` or `"tie"`. No cases → `{ a: 0, b: 0, winner: "tie" }`.

## Example 1

```text
INPUT:  cases = [ { question: "Capital of France?", expected: "Paris" },
                  { question: "Capital of Italy?",  expected: "Rome" },
                  { question: "Capital of Spain?",  expected: "Madrid" } ]
        answerA = answers ["Paris", "It is Rome.", "Madrid"]
        answerB = answers [" paris ", "Rome", "Barcelona"]
OUTPUT: { a: 2, b: 2, winner: "tie" }
```

**Explanation:** A: "It is Rome." has more words, so it is wrong. B: " paris " is right after `trim` and lower case; "Barcelona" is wrong.

## Example 2

```text
INPUT:  cases = [], answerA = same as Example 1, answerB = same as Example 1
OUTPUT: { a: 0, b: 0, winner: "tie" }
```

## See your logs

Put `console.log` anywhere in `task27.ts`, then run `npm run try:basics:27` (or open `task27.ts` and press **F5**). It calls `compare` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:27 2`.
