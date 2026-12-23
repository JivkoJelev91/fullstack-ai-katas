# Wait for the Training

**Task ID:** FT-004 · **File:** `src/fine-tuning/task4/task4.ts` · **Tests:** `npm run test:ft:4`

## REQUIREMENT

Training takes hours, so your code asks again and again (polling). Write `waitForModel(getJob, wait)`: repeat `await getJob()`: `status` `"done"` → return its `model`; `"failed"` → throw `Error("Training failed")`; `"running"` → `await wait()` and ask again.

## Example 1

```text
INPUT:  getJob = gives running, running, then done (model "my-model")
        wait   = waits a moment
OUTPUT: "my-model"
```

**Explanation:** `getJob` is called 3 times, `wait` 2 times.

## Example 2

```text
INPUT:  getJob = gives running, then failed
        wait   = waits a moment
OUTPUT: throws Error("Training failed")
```

**Explanation:** `wait` is called once.
