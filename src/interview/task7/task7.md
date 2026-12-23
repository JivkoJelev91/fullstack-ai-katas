# The Plan of an Agent

**Task ID:** INT-007 · **File:** `src/interview/task7/task7.ts` · **Tests:** `npm run test:interview:7` · **Try:** F5 or `npm run try:interview:7`

## REQUIREMENT

An agent made a plan, but some steps need the results of others: you can't send the email before you know the hotel. Write `stepOrder(steps)`: return the names of the steps in the order they must run.

- A step is **ready** when all steps in its `needs` have already run. `needs: []` means it is ready from the start.
- Run one step at a time. If several are ready, take the one that is first in `steps`. After every step look again from the start of `steps`.
- If some steps are left but none of them is ready, they wait for each other in a circle: throw `Error("Circle")`.

## Example 1

```text
INPUT:  steps = [
                  { name: "email", needs: ["hotel", "flight"] },
                  { name: "hotel", needs: ["flight"] },
                  { name: "flight", needs: [] },
                ]
OUTPUT: ["flight", "hotel", "email"]
```

**Explanation:** only `flight` is ready at the start. Then `hotel` is ready, and `email` only after both.

## Example 2

```text
INPUT:  steps = [
                  { name: "a", needs: ["c"] },
                  { name: "b", needs: [] },
                  { name: "c", needs: [] },
                  { name: "d", needs: [] },
                ]
OUTPUT: ["b", "c", "a", "d"]
```

**Explanation:** b, c and d are ready, and b is first in `steps`. Then c. Now a is ready too, and it is before d in `steps`.

## Example 3

```text
INPUT:  steps = [
                  { name: "report", needs: ["sales"] },
                  { name: "sales", needs: [] },
                  { name: "chart", needs: [] },
                ]
OUTPUT: ["sales", "report", "chart"]
```

**Explanation:** `sales` and `chart` are ready, and `sales` is first in `steps`. After it `report` is ready too, and it is before `chart`.

## Example 4

```text
INPUT:  steps = [
                  { name: "a", needs: ["b"] },
                  { name: "b", needs: ["a"] },
                ]
OUTPUT: throws Error("Circle")
```

**Explanation:** a waits for b, and b waits for a, so nothing is ever ready.

## Example 5

```text
INPUT:  steps = [
                  { name: "ok", needs: [] },
                  { name: "x", needs: ["y"] },
                  { name: "y", needs: ["z"] },
                  { name: "z", needs: ["x"] },
                ]
OUTPUT: throws Error("Circle")
```

**Explanation:** `ok` runs, but x, y and z wait for each other.

## See your logs

Put `console.log` anywhere in `task7.ts`, then run `npm run try:interview:7` (or open `task7.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:interview:7 2`.
