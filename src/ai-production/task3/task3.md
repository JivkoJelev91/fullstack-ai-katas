# The Same Question at Once

**Task ID:** AIOPS-003 · **File:** `src/ai-production/task3/task3.ts` · **Tests:** `npm run test:aiops:3` · **Try:** F5 or `npm run try:aiops:3`

## REQUIREMENT

A hundred users ask the same question in the same second; they can all wait for one model call. Write `askOnce(question, running, ask)`: `running` is a `Map` question → the promise of its answer (in the examples written as `{ question: answer }`, with the answer its promise gives).

- `question` is already in `running` → don't call `ask`; wait for that promise and return its answer.
- Otherwise call `ask(question)` (without `await` first), put its promise in `running` at once, then wait for it. When it is ready, remove the question from `running` and return the answer.
- `ask` throws → `askOnce` throws the same error, and the question is removed from `running` too. Otherwise everybody who asks it later gets the old error.

In the examples (`play.ts`), `ask` waits 10 ms, answers `"answer to <question>"` and adds which call it was: `"answer to a (call 1)"`. A round is a list of questions asked at the same moment; the next round starts when the round before is answered. A failed `ask` is written `Error("...")` in OUTPUT. OUTPUT is what every call of `askOnce` returned, round by round.

## Example 1

```text
INPUT:  running = { "Where?": "Sofia" }, rounds = [ ["How long?", "How long?"] ]
OUTPUT: [ ["answer to How long? (call 1)", "answer to How long? (call 1)"] ]
```

**Explanation:** the second call finds "How long?" in `running` and waits for the same promise: one call for two users.

## Example 2

```text
INPUT:  running = { "Where?": "Sofia" }, rounds = [ ["How long?", "How long?"], ["How long?"] ]
OUTPUT: [ ["answer to How long? (call 1)", "answer to How long? (call 1)"], ["answer to How long? (call 2)"] ]
```

**Explanation:** the second round comes after the first answer was ready and removed, so it needs a new call.

## Example 3

```text
INPUT:  running = { "Where?": "Sofia" }, rounds = [ ["a", "b", "a"], ["b"] ]
OUTPUT: [ ["answer to a (call 1)", "answer to b (call 2)", "answer to a (call 1)"], ["answer to b (call 3)"] ]
```

**Explanation:** different questions need different calls. In the second round "b" is not in `running` any more.

## Example 4

```text
INPUT:  running = { "a": "ready" }, rounds = [ ["a"], ["a"] ]
OUTPUT: [ ["ready"], ["ready"] ]
```

**Explanation:** someone asked a moment ago, so `ask` is not called; this call waits for that promise. Removing "a" is the job of the call that started it, so it stays for the second round too.

## Example 5

```text
INPUT:  running = { "Where?": "Sofia" }, rounds = [ ["a", "a", "a", "a", "a"] ]
OUTPUT: [ ["answer to a (call 1)", "answer to a (call 1)", "answer to a (call 1)", "answer to a (call 1)", "answer to a (call 1)"] ]
```

**Explanation:** five users, one call.

## Example 6

```text
CALL 1 OF ask throws Error("model is down"), after 10 ms

INPUT:  running = { "Where?": "Sofia" }, rounds = [ ["a", "a"], ["a"] ]
OUTPUT: [ [Error("model is down"), Error("model is down")], ["answer to a (call 2)"] ]
```

**Explanation:** both users of the first round wait for call 1, so both get its error. After it "a" is not in `running` any more, so the second round asks again and gets an answer.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:aiops:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:aiops:3 2`.
