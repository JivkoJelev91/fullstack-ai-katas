# Wait and Try Again

**Task ID:** BASIC-019 · **File:** `src/ai-basics/task19/task19.ts` · **Tests:** `npm run test:basics:19` · **Try:** `npm run try:basics:19`

## REQUIREMENT

Write `retry(call, tries, wait)`. Sometimes the model is busy and the call fails, so try again, at most `tries` times in all:

- A try works → return its result. No more tries, no more waiting.
- A try fails and it is not the last one → wait, then try again. After try 1 wait 1 second, after try 2 wait 2 seconds, and so on.
- The last try fails → throw its error, without waiting.

## INPUT

`call`: calls the model; returns a string or throws. `tries`: how many times to try at most. `wait(seconds)`: waits that many seconds (`await` it).

## OUTPUT

The result of the first try that works.

## EXPLANATION

### Example 1

```text
INPUT:  tries = 3, call: throws, throws, returns "ok"
OUTPUT: "ok"
```

Try 1 throws → `wait(1)`. Try 2 throws → `wait(2)`. Try 3 returns `"ok"`, so `"ok"` is returned.

**Calls:** `retry` is called **once**. Inside it `call` runs **3 times** and `wait` **2 times**.

### Example 2

```text
INPUT:  tries = 5, call: throws 4 times, then returns "ok"
OUTPUT: "ok"
```

Tries 1 to 4 throw, and after them `wait(1)`, `wait(2)`, `wait(3)`, `wait(4)`: each time one second longer. Try 5 returns `"ok"`.
