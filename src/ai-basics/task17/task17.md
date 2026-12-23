# A Model as a Judge

**Task ID:** BASIC-017 · **File:** `src/ai-basics/task17/task17.ts` · **Tests:** `npm run test:basics:17` · **Try:** F5 or `npm run try:basics:17` · **Real model:** `npm run try:basics:17 1 real`

## REQUIREMENT

"Is this answer polite?" can't be checked with `===`, so a second model judges. Write `judge(answer, rule, llm)`: call the model once with one `user` message that contains `answer` and `rule` (the rest of the text is yours). Ignoring spaces around it: `PASS` → `{ passed: true, reason: "" }`; `FAIL: <reason>` → `{ passed: false, reason }` (everything after the first `FAIL: `); anything else → throw an `Error`.

## Example 1

```text
INPUT:  answer = "Go away", rule = "Be polite", llm = answers "FAIL: It is rude."
OUTPUT: { passed: false, reason: "It is rude." }
```

## Example 2

```text
INPUT:  answer = "Hi", rule = "Be polite", llm = answers "  PASS  "
OUTPUT: { passed: true, reason: "" }
```

**Explanation:** spaces around don't matter.

## Example 3

```text
INPUT:  answer = "Hi", rule = "Be polite", llm = answers "FAIL: Too long: 5 lines"
OUTPUT: { passed: false, reason: "Too long: 5 lines" }
```

**Explanation:** only the first `FAIL: ` is cut off.

## Example 4

```text
INPUT:  answer = "Hi", rule = "Be polite", llm = answers "I think PASS"   (or "PASS because it is nice", or "")
OUTPUT: throws an Error
```

**Explanation:** not exactly `PASS` and doesn't start with `FAIL: `.

## See your logs

Put `console.log` anywhere in `task17.ts`, then run `npm run try:basics:17` (or open `task17.ts` and press **F5**). It calls `judge` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:17 2`.

**With a real model:** add `real` at the end: `npm run try:basics:17 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
