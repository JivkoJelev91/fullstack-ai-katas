# Wait and Try Again

**Task ID:** BASIC-019 · **File:** `src/ai-basics/task19/task19.ts` · **Tests:** `npm run test:basics:19` · **Try:** F5 or `npm run try:basics:19`

## REQUIREMENT

Sometimes the model is busy and the call fails. Write `retry(call, tries, wait)`: try `call` at most `tries` times. It works → return its result. It fails and it is not the last try → `await wait(n)` after try n (1 second, then 2, ...) and try again. The last try fails → throw its error, without waiting.

## Example 1

```text
INPUT:  tries = 3, call: throws, throws, returns "ok"
OUTPUT: "ok"
```

**Explanation:** `wait(1)` after try 1, `wait(2)` after try 2, try 3 works.

## Example 2

```text
INPUT:  tries = 5, call: throws 4 times, then returns "ok"
OUTPUT: "ok"
```

**Explanation:** `wait(1)`, `wait(2)`, `wait(3)`, `wait(4)`, then try 5 works.

## Example 3

```text
INPUT:  tries = 3, call: always throws Error("busy")
OUTPUT: throws Error("busy")
```

**Explanation:** `wait(1)`, `wait(2)`; try 3 is the last, so its error is thrown without waiting.

## See your logs

Put `console.log` anywhere in `task19.ts`, then run `npm run try:basics:19` (or open `task19.ts` and press **F5**). It calls `retry` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:19 2`.
