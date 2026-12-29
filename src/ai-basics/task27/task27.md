# Prompt A or Prompt B

**Task ID:** BASIC-027 · **File:** `src/ai-basics/task27/task27.ts` · **Tests:** `npm run test:basics:27` · **Try:** F5 or `npm run try:basics:27`

## REQUIREMENT

To prove a new prompt is better, run both on the same questions. Write `compare(cases, answerA, answerB)`:

- Ask every `question` once to `answerA` and once to `answerB` (both are `async`: `await answerA(question)`).
- `a` / `b` = how many answers of A / B are right. An answer is right when, after `trim()` and in lower case, it is equal to `expected` in lower case.
- Return `{ a, b, winner }`: `winner` is `"A"` when `a > b`, `"B"` when `b > a`, else `"tie"`.

In the examples `answerA` and `answerB` are written as what they answer: `{ question: answer }`. For a question that is not there they answer `"I don't know"`.

## Example 1

```text
INPUT:  cases   = [ { question: "Capital of France?", expected: "Paris" },
                    { question: "Capital of Italy?",  expected: "Rome" },
                    { question: "Capital of Spain?",  expected: "Madrid" } ]
        answerA = { "Capital of France?": "Paris", "Capital of Italy?": "It is Rome.", "Capital of Spain?": "Madrid" }
        answerB = { "Capital of France?": " paris ", "Capital of Italy?": "Rome", "Capital of Spain?": "Barcelona" }
OUTPUT: { a: 2, b: 2, winner: "tie" }
```

**Explanation:** A: "It is Rome." has more words, so it is wrong. B: " paris " is right after `trim()` and lower case; "Barcelona" is wrong.

## Example 2

```text
INPUT:  cases   = [ { question: "Capital of France?", expected: "Paris" },
                    { question: "Capital of Italy?",  expected: "Rome" },
                    { question: "Capital of Spain?",  expected: "Madrid" } ]
        answerA = { "Capital of France?": "Paris", "Capital of Italy?": "Rome", "Capital of Spain?": "Madrid" }
        answerB = { "Capital of France?": "Lyon" }
OUTPUT: { a: 3, b: 0, winner: "A" }
```

**Explanation:** B answers "I don't know" to Italy and Spain.

## Example 3

```text
INPUT:  cases   = [ { question: "Capital of France?", expected: "Paris" },
                    { question: "Capital of Italy?",  expected: "Rome" },
                    { question: "Capital of Spain?",  expected: "Madrid" } ]
        answerA = { "Capital of Italy?": "ROME" }
        answerB = { "Capital of Italy?": "rome", "Capital of Spain?": "  Madrid\n" }
OUTPUT: { a: 1, b: 2, winner: "B" }
```

**Explanation:** "ROME" and "rome" are both right in lower case; "  Madrid\n" is right after `trim()`.

## Example 4

```text
INPUT:  cases   = [ { question: "Capital of France?", expected: "Paris" } ]
        answerA = { "Capital of France?": "Paris, France" }
        answerB = { "Capital of France?": "PARIS" }
OUTPUT: { a: 0, b: 1, winner: "B" }
```

**Explanation:** "Paris, France" has more words than "Paris", so it is not right.

## See your logs

Put `console.log` anywhere in `task27.ts`, then run `npm run try:basics:27` (or open `task27.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:27 2`.
