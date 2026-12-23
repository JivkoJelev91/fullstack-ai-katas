# The Same Question at Once

**Task ID:** AIOPS-003 · **File:** `src/ai-production/task3/task3.ts` · **Tests:** `npm run test:aiops:3` · **Try:** F5 or `npm run try:aiops:3`

## REQUIREMENT

A hundred users ask the same question in the same second; they can all wait for one model call. Write `askOnce(question, running, ask)`: `running` is a `Map` question → the promise of its answer.

- `question` is already in `running` → don't call `ask`; wait for that promise and return its answer.
- Otherwise call `ask(question)` (without `await` first), put its promise in `running` at once, then wait for it. When it is ready, remove the question from `running` and return the answer.

In the examples (`play.ts`), `ask` waits 10 ms and answers `"answer to <question>"`. `running` starts with the given questions, each with a ready answer. A round is a list of questions asked at the same moment; the next round starts when the round before is answered. OUTPUT is the answers of every round, every question `ask` got, and the questions left in `running` at the end.

## Example 1

```text
INPUT:  running = empty
        rounds  = [ ["How long?", "How long?"] ]
OUTPUT: { answers: [ ["answer to How long?", "answer to How long?"] ],
          asked: ["How long?"],
          runningAtTheEnd: [] }
```

**Explanation:** the second call finds "How long?" in `running` and waits for the same promise: one call for two users. When it is ready, the question is removed.

## Example 2

```text
INPUT:  running = empty
        rounds  = [ ["a", "a", "a", "a", "a"] ]
OUTPUT: { answers: [ ["answer to a", "answer to a", "answer to a", "answer to a", "answer to a"] ],
          asked: ["a"],
          runningAtTheEnd: [] }
```

## Example 3

```text
INPUT:  running = empty
        rounds  = [ ["a", "b"] ]
OUTPUT: { answers: [ ["answer to a", "answer to b"] ],
          asked: ["a", "b"],
          runningAtTheEnd: [] }
```

**Explanation:** different questions need different calls.

## Example 4

```text
INPUT:  running = { "a" → a promise that gives "ready" }
        rounds  = [ ["a"] ]
OUTPUT: { answers: [ ["ready"] ],
          asked: [],
          runningAtTheEnd: ["a"] }
```

**Explanation:** someone asked a moment ago, so `ask` is not called; this call waits for that promise. Removing "a" is the job of the call that started it, so it stays.

## Example 5

```text
INPUT:  running = empty
        rounds  = [ ["How long?", "How long?"], ["How long?"] ]
OUTPUT: { answers: [ ["answer to How long?", "answer to How long?"], ["answer to How long?"] ],
          asked: ["How long?", "How long?"],
          runningAtTheEnd: [] }
```

**Explanation:** the second round comes after the first answer was ready and removed, so it needs a new call.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:aiops:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:aiops:3 2`.
