# Fix the Search

**Task ID:** INT-008 · **File:** `src/interview/task8/task8.ts` · **Tests:** `npm run test:interview:8`

## REQUIREMENT

Some interviews give you broken code: read it, run the tests, fix one bug at a time. `search(docs, query)` is written but has 3 bugs. It must return the docs that contain every word of the query, ignoring upper/lower case, sorted by title, without changing the input list.

## Example 1

```text
INPUT:  query = "Red car"
        docs  = [ { title: "B", text: "a red car" }, { title: "A", text: "My car is RED" }, { title: "C", text: "a red apple" } ]
OUTPUT: [ { title: "A", … }, { title: "B", … } ]
```

**Explanation:** C has no "car"; A comes before B by title.
