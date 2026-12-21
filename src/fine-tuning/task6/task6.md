# Keep Some for the Test

**Task ID:** FT-006 · **File:** `src/fine-tuning/task6/task6.ts` · **Tests:** `npm run test:ft:6` · **Try:** F5 or `npm run try:ft:6`

## REQUIREMENT

A model tested on the examples it trained on looks perfect, so put part aside, the same way every time. Write `splitExamples(examples, every)`: count from 1; example number `every`, `2 × every`, … goes to `test`, all others to `train`, both in order. Don't change `examples`.

## Example 1

```text
INPUT:  examples = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"], every = 5
OUTPUT: { train: ["a", "b", "c", "d", "f", "g", "h", "i", "k"], test: ["e", "j"] }
```

**Explanation:** numbers 5 (e) and 10 (j) go to `test`: 1 of every 5.

## Example 2

```text
INPUT:  examples = [1, 2, 3], every = 10
OUTPUT: { train: [1, 2, 3], test: [] }
```

**Explanation:** fewer examples than `every`.

## Example 3

```text
INPUT:  examples = [], every = 5
OUTPUT: { train: [], test: [] }
```

## See your logs

Put `console.log` anywhere in `task6.ts`, then run `npm run try:ft:6` (or open `task6.ts` and press **F5**). It calls `splitExamples` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ft:6 2`.
