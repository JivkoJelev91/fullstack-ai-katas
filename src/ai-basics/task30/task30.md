# At Most N at Once: p-limit

**Task ID:** BASIC-030 · **File:** `src/ai-basics/task30/task30.ts` · **Tests:** `npm run test:basics:30` · **Try:** F5 or `npm run try:basics:30`

## REQUIREMENT

The same problem as BASIC-026, solved with a library. You have many questions for the model. Sending all at once gets `429 Too Many Requests`; sending them one by one is slow. The library `p-limit` sends the next question as soon as there is a free place.

Write `askAll(ask, questions, limit)` with `p-limit`: send every question, with at most `limit` requests running at the same time, and return the answers in the order of `questions`. If a request throws, throw its error.

- `run` is ready in the starter: `pLimit(limit)` made it, and it remembers the limit.
- `run(() => ask(question))` waits for a free place, sends the question and gives a Promise with the answer.
- `await Promise.all([...])` waits for several Promises and gives their answers in the same order.

## Example 1

```text
INPUT:  ask       = the model: answers "Capital of Japan?" in 60 ms, "Capital of Egypt?" in 40 ms, the others in 20 ms;
                    throws Error("429 Too Many Requests") if more than 3 requests run at once
        questions = ["Capital of Japan?", "Capital of Egypt?", "Capital of Cuba?", "Capital of Norway?"]
        limit     = 3
OUTPUT: ["Tokyo", "Cairo", "Havana", "Oslo"]
```

**Explanation:** Japan, Egypt and Cuba are sent first. Cuba finishes first, so Norway is sent at once, while Japan and Egypt are still running. The answers are in the order of `questions`.

## Example 2

```text
INPUT:  ask       = the model: answers "Capital of France?" in 400 ms, the others in 20 ms;
                    throws Error("429 Too Many Requests") if more than 2 requests run at once;
                    throws Error("Too slow") if a question is sent after 300 ms
        questions = ["Capital of France?", "Capital of Italy?", "Capital of Spain?", "Capital of Greece?"]
        limit     = 2
OUTPUT: ["Paris", "Rome", "Madrid", "Athens"]
```

**Explanation:** France is slow. Spain and Greece are sent while France is still running, so nothing is too slow. The answer for France comes last, but it is first in the OUTPUT, because its question is first.

## Example 3

```text
INPUT:  ask       = the model: answers "Capital of Peru?" in 20 ms,
                    throws Error("500 Server Error") for "Capital of Chile?"
        questions = ["Capital of Peru?", "Capital of Chile?"]
        limit     = 2
OUTPUT: throws Error("500 Server Error")
```

## See your logs

Put `console.log` in `task30.ts`, then press **F5** or run `npm run try:basics:30` (Example 1). Another example: `npm run try:basics:30 2`.
