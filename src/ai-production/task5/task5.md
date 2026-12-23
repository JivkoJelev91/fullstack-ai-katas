# A New Model for Some Users

**Task ID:** AIOPS-005 · **File:** `src/ai-production/task5/task5.ts` · **Tests:** `npm run test:aiops:5` · **Try:** F5 or `npm run try:aiops:5`

## REQUIREMENT

A new model first goes to a few users, and the same user always gets the same model. Write `pickModel(userNumber, percent)`: take the last two digits of `userNumber`; less than `percent` → `"new"`, otherwise `"old"`.

## Example 1

```text
INPUT:  pickModel(userNumber, percent)
        userNumber = 1205
        percent    = 10
OUTPUT: "new"
```

**Explanation:** 05 = 5 < 10.

## Example 2

```text
INPUT:  pickModel(userNumber, percent)
        userNumber = 1210
        percent    = 10
OUTPUT: "old"
```

**Explanation:** 10 is not less than 10.

## Example 3

```text
INPUT:  pickModel(userNumber, percent)
        userNumber = 1299
        percent    = 100
OUTPUT: "new"
```

**Explanation:** 99 < 100: everybody gets the new model.

## Example 4

```text
INPUT:  pickModel(userNumber, percent)
        userNumber = 142
        percent    = 42
OUTPUT: "old"
```

**Explanation:** 42 is not less than 42.

## Example 5

```text
INPUT:  pickModel(userNumber, percent)
        userNumber = 1200
        percent    = 0
OUTPUT: "old"
```

**Explanation:** 0 is not less than 0: nobody gets the new model.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:aiops:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:aiops:5 2`.
