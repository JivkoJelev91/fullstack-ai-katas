# The Plan of an Agent

**Task ID:** INT-007 · **Level:** 2 · **File:** `src/interview/task7/task7.ts` · **Tests:** `npm run test:interview:7`

An agent made a plan. Some steps need the result of other steps.

## stepOrder(steps)

**REQUIREMENT:** Return the names in an order that works: a step comes after everything in its `needs`. When several steps are ready, take the one that is first in the list. If the steps wait for each other in a circle, throw `Error("Circle")`.

**INPUT:**

```
[
  { name: "email",  needs: ["hotel", "flight"] },
  { name: "hotel",  needs: ["flight"] },
  { name: "flight", needs: [] },
]
```

**OUTPUT:** `["flight", "hotel", "email"]`

A circle: `a` needs `b`, and `b` needs `a`.
