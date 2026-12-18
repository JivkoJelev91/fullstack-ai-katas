# What Got Worse

**Task ID:** BASIC-016 · **Level:** 1 · **File:** `src/ai-basics/task16/task16.ts` · **Tests:** `npm run test:basics:16`

You changed the prompt. The total score went up, but some examples that worked before may now be broken. These are called regressions.

## findRegressions(before, after)

**REQUIREMENT:** Return the ids of the examples that passed in `before` and don't pass in `after`, in the order of `after`. The two arrays can be in a different order. An example that exists only in one of them is not a regression.

**INPUT:**

```
before: [ { id: "e1", passed: true }, { id: "e2", passed: true }, { id: "e3", passed: false } ]
after:  [ { id: "e3", passed: true }, { id: "e2", passed: false }, { id: "e1", passed: true }, { id: "e4", passed: false } ]
```

**OUTPUT:**

```
[ "e2" ]
```

**Why:** e1 still passes, e2 is broken now, e3 is fixed, e4 is new.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:16`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:16`, your logs are under every test, in the lines that start with `LOG:`.
