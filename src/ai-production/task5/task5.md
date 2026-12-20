# A New Model for Some Users

**Task ID:** AIOPS-005 · **File:** `src/ai-production/task5/task5.ts` · **Tests:** `npm run test:aiops:5`

## REQUIREMENT

A new model first goes to a few users, and the same user always gets the same model. Write `pickModel(userNumber, percent)`: take the last two digits of `userNumber`; less than `percent` → `"new"`, otherwise `"old"`.

## Example 1

```text
INPUT:  userNumber = 1205, percent = 10
OUTPUT: "new"
```

**Explanation:** 05 = 5 < 10.

## Example 2

```text
INPUT:  userNumber = 1210, percent = 10
OUTPUT: "old"
```

**Explanation:** 10 is not less than 10.

## Example 3

```text
INPUT:  userNumber = 1299, percent = 100
OUTPUT: "new"
```
