# A New Model for Some Users

**Task ID:** AIOPS-005 · **Level:** 1 · **File:** `src/ai-production/task5/task5.ts` · **Tests:** `npm run test:aiops:5`

A new model first goes to a few users. If something is wrong, only they see it. The same user must always get the same model.

## pickModel(userNumber, percent)

**REQUIREMENT:** Take the last two digits of `userNumber`. If they are less than `percent`, return `"new"`, otherwise `"old"`.

| userNumber | percent | Last two digits | OUTPUT |
| --- | --- | --- | --- |
| 1205 | 10 | 5 | `"new"` |
| 1210 | 10 | 10 | `"old"` |
| 1299 | 100 | 99 | `"new"` |
