# Wait for the Training

**Task ID:** FT-004 · **File:** `src/fine-tuning/task4/task4.ts` · **Tests:** `npm run test:ft:4` · **Try:** F5 or `npm run try:ft:4`

## REQUIREMENT

Fine-tuning a model takes hours. You can't keep one request open that long, so your code asks "ready?" again and again. This is called polling. Write `waitForModel(getJob, wait)`. `await getJob()` gives the training job now: `{ status, model }`. `await wait()` waits a moment.

Ask for the job and look at its `status`:

- `"done"` → return its `model`.
- `"failed"` → throw `Error("Training failed")`.
- `"running"` → wait once, then ask again. Repeat until the job is done or failed; there is no limit.

In the examples what `getJob` gives depends on how many times `wait` was called before it. If you ask twice without waiting, or wait when it isn't needed, `getJob` throws an error that says so.

## Example 1

```text
INPUT:  getJob = after 0 waits: { status: "running", model: "" }
                 after 1 wait:  { status: "running", model: "" }
                 after 2 waits: { status: "done", model: "my-model" }
        wait   = waits a moment
OUTPUT: "my-model"
```

**Explanation:** ask: running, wait; ask: running, wait; ask: done. So `getJob` is called 3 times and `wait` 2 times.

## Example 2

```text
INPUT:  getJob = after 0 waits: { status: "running", model: "" }
                 after 1 wait:  { status: "failed", model: "" }
        wait   = waits a moment
OUTPUT: throws Error("Training failed")
```

**Explanation:** the second time the job has failed.

## Example 3

```text
INPUT:  getJob = after 0 waits: { status: "done", model: "shop-bot-7" }
        wait   = waits a moment
OUTPUT: "shop-bot-7"
```

**Explanation:** the job is already done at the first question, so there is no wait.

## Example 4

```text
INPUT:  getJob = after 0 waits: { status: "running", model: "" }
                 after 1 wait:  { status: "running", model: "" }
                 after 2 waits: { status: "running", model: "" }
                 after 3 waits: { status: "running", model: "" }
                 after 4 waits: { status: "running", model: "" }
                 after 5 waits: { status: "done", model: "shop-bot-8" }
        wait   = waits a moment
OUTPUT: "shop-bot-8"
```

**Explanation:** 5 waits, then done.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:ft:4` (or open `task4.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:ft:4 2`.
