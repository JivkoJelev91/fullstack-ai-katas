# A Model as a Judge

**Task ID:** BASIC-017 · **File:** `src/ai-basics/task17/task17.ts` · **Tests:** `npm run test:basics:17` · **Try:** F5 or `npm run try:basics:17` · **Real model:** `npm run try:basics:17 1 real`

## REQUIREMENT

"Is this answer polite?" can't be checked with `===`, so a second model judges. Write `judge(answer, rule, llm)`:

1. Call the model once with one `user` message that contains `answer` and `rule` (the rest of the text is yours, for example `Rule: ... Answer: ... Reply PASS or FAIL: <reason>.`).
2. Read what the model wrote, after `trim()`:
   - exactly `PASS` → `{ passed: true, reason: "" }`
   - starts with `FAIL: ` → `{ passed: false, reason: <everything after the first "FAIL: "> }`
   - anything else → throw `Error("The judge wrote: <what it wrote, after trim()>")`

In the examples, `llm = judgeWrites(answer, rule, text)` (in `judges.ts`): it writes `text` only when it gets one user message with both `answer` and `rule` in it; otherwise it writes `the model got: <the messages>`.

## Example 1

```text
INPUT:  judge(answer, rule, llm)
        answer = "Go away"
        rule   = "Be polite"
        llm    = judgeWrites("Go away", "Be polite", "\nFAIL: It is rude.\n")
OUTPUT: { passed: false, reason: "It is rude." }
```

**Explanation:** after `trim()` the text starts with `FAIL: `; the reason is the rest.

## Example 2

```text
INPUT:  judge(answer, rule, llm)
        answer = "Thank you!"
        rule   = "Be polite"
        llm    = judgeWrites("Thank you!", "Be polite", "  PASS  ")
OUTPUT: { passed: true, reason: "" }
```

**Explanation:** spaces around don't matter.

## Example 3

```text
INPUT:  judge(answer, rule, llm)
        answer = "Hi"
        rule   = "Keep it short"
        llm    = judgeWrites("Hi", "Keep it short", "FAIL: Too long: 5 lines")
OUTPUT: { passed: false, reason: "Too long: 5 lines" }
```

**Explanation:** only the first `FAIL: ` is cut off.

## Example 4

```text
INPUT:  judge(answer, rule, llm)
        answer = "Hi"
        rule   = "Be polite"
        llm    = judgeWrites("Hi", "Be polite", "I think PASS")
OUTPUT: throws Error("The judge wrote: I think PASS")
```

**Explanation:** it is not exactly `PASS` and doesn't start with `FAIL: `.

## Example 5

```text
INPUT:  judge(answer, rule, llm)
        answer = "Hi"
        rule   = "Be polite"
        llm    = judgeWrites("Hi", "Be polite", " PASS because it is nice ")
OUTPUT: throws Error("The judge wrote: PASS because it is nice")
```

**Explanation:** it starts with `PASS`, but it is not exactly `PASS`.

## See your logs

Put `console.log` anywhere in `task17.ts`, then run `npm run try:basics:17` (or open `task17.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:17 2`.

**With a real model:** add `real` at the end: `npm run try:basics:17 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
