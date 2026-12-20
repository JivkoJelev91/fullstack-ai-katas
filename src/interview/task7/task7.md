# The Plan of an Agent

**Task ID:** INT-007 · **File:** `src/interview/task7/task7.ts` · **Tests:** `npm run test:interview:7`

## REQUIREMENT

Some steps of a plan need the results of others. Write `stepOrder(steps)`: return the names in an order where every step comes after everything in its `needs`. When several steps are ready, take the one first in the list. Steps waiting for each other in a circle → throw `Error("Circle")`.

## Example 1

```text
INPUT:  steps = [ { name: "email",  needs: ["hotel", "flight"] },
                  { name: "hotel",  needs: ["flight"] },
                  { name: "flight", needs: [] } ]
OUTPUT: ["flight", "hotel", "email"]
```

## Example 2

```text
INPUT:  steps = [ { name: "a", needs: ["b"] }, { name: "b", needs: ["a"] } ]
OUTPUT: throws Error("Circle")
```
