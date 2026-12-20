# Prompt A or Prompt B

**Task ID:** BASIC-027 · **Level:** 1 · **File:** `src/ai-basics/task27/task27.ts` · **Tests:** `npm run test:basics:27`

You changed the prompt and think the new one is better. "It looked better on two questions" is not proof. You run **both** versions on the **same** list of questions with known right answers and count which one is right more often.

## compare(cases, answerA, answerB)

`answerA` and `answerB` are the two versions: each takes a question and returns the answer of the model (a Promise).

**REQUIREMENT:** Ask every question of `cases` to both versions, once each. Return `{ a, b, winner }`:

- `a` = how many answers of A are right, `b` = the same for B.
- An answer is right when, after `trim()` and in lower case, it is the same as `expected` in lower case.
- `winner` is `"A"` when `a > b`, `"B"` when `b > a`, and `"tie"` when they are equal.

No cases → `{ a: 0, b: 0, winner: "tie" }`.

**INPUT:**

```
cases: [ { question: "Capital of France?",  expected: "Paris" },
         { question: "Capital of Italy?",   expected: "Rome" },
         { question: "Capital of Spain?",   expected: "Madrid" } ]
```

| question | A answers | right? | B answers | right? |
| --- | --- | --- | --- | --- |
| Capital of France? | `"Paris"` | yes | `" paris "` | yes |
| Capital of Italy? | `"It is Rome."` | no | `"Rome"` | yes |
| Capital of Spain? | `"Madrid"` | yes | `"Barcelona"` | no |

**OUTPUT:** `{ a: 2, b: 2, winner: "tie" }`

**Calls:** `compare` is called **once**. Inside it `answerA` is called **3 times** and `answerB` **3 times**: once for every question.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:27`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:27`, your logs are under every test, in the lines that start with `LOG:`.
