# Wait for the Training

**Task ID:** FT-004 · **Level:** 2 · **File:** `src/fine-tuning/task4/task4.ts` · **Tests:** `npm run test:ft:4`

Training takes hours. Your code asks again and again if it is ready. This is called **polling**.

## waitForModel(getJob, wait)

**REQUIREMENT:** Repeat:

1. Get the job with `await getJob()`.
2. If its `status` is `"done"`, return its `model`.
3. If it is `"failed"`, throw `Error("Training failed")`.
4. If it is `"running"`, `await wait()` and start again.

| INPUT: the statuses, one after the other | OUTPUT | `wait` is called |
| --- | --- | --- |
| running, running, done (model `"my-model"`) | `"my-model"` | 2 times |
| running, failed | throws `Error("Training failed")` | 1 time |

**Calls:** each row is **one** call of `waitForModel`. In the first row, inside it `getJob` is called **3 times** and `wait` **2 times**.
