# Keep Some for the Test

**Task ID:** FT-006 · **File:** `src/fine-tuning/task6/task6.ts` · **Tests:** `npm run test:ft:6` · **Try:** F5 or `npm run try:ft:6`

## REQUIREMENT

If you test a model with the same examples you trained it on, it looks perfect: it has already seen the answers. So before the training you put some examples aside, only for the test. Write `splitExamples(examples, every)`: return `{ train, test }`.

- Count the examples from 1. Example number `every`, then `2 × every`, `3 × every` and so on go to `test`.
- All the others go to `train`.
- Both lists keep the order of `examples`.

## Example 1

```text
INPUT:  examples = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"]
        every    = 5
OUTPUT: { train: ["a", "b", "c", "d", "f", "g", "h", "i", "k"], test: ["e", "j"] }
```

**Explanation:** number 5 is e and number 10 is j, so they go to `test`.

## Example 2

```text
INPUT:  examples = ["a", "b", "c", "d"]
        every    = 4
OUTPUT: { train: ["a", "b", "c"], test: ["d"] }
```

**Explanation:** number 4 is the last one, d.

## Example 3

```text
INPUT:  examples = ["a", "b", "c"]
        every    = 10
OUTPUT: { train: ["a", "b", "c"], test: [] }
```

**Explanation:** there is no example number 10, so `test` is empty.

## Example 4

```text
INPUT:  examples = ["a", "b", "c", "d", "e"]
        every    = 2
OUTPUT: { train: ["a", "c", "e"], test: ["b", "d"] }
```

**Explanation:** every second example goes to `test`: b and d.

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:ft:6` (or open `task6.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:ft:6 2`.
