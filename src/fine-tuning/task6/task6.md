# Keep Some for the Test

**Task ID:** FT-006 · **Level:** 1 · **File:** `src/fine-tuning/task6/task6.ts` · **Tests:** `npm run test:ft:6`

After the training you must check whether the new model is better. If you check it on the same examples it trained on, it looks perfect, because it has **seen the answers**. That says nothing about new questions. So before the training you put part of the examples aside: the model trains on the **train** part, and you test it only on the **test** part, which it has never seen.

The split must be the same every time you run it (not random), so that two trainings are tested on the same questions.

## splitExamples(examples, every)

**REQUIREMENT:** Return `{ train, test }`. Count the examples from 1: example number `every`, `2 × every`, `3 × every` … goes to `test`. All the others go to `train`. Both keep the order of `examples`.

- Fewer examples than `every` → all go to `train`, and `test` is `[]`.
- No examples → `{ train: [], test: [] }`.
- Don't change `examples`.

**INPUT:** `examples: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"]`, `every: 5`

| Number | 1 | 2 | 3 | 4 | **5** | 6 | 7 | 8 | 9 | **10** | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Example | a | b | c | d | **e** | f | g | h | i | **j** | k |

**OUTPUT:**

```
{ train: ["a", "b", "c", "d", "f", "g", "h", "i", "k"], test: ["e", "j"] }
```

`every: 5` puts 1 of every 5 examples (20%) in the test part.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:ft:6`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:ft:6`, your logs are under every test, in the lines that start with `LOG:`.
