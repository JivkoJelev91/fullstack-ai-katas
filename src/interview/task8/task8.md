# Fix the Search

**Task ID:** INT-008 · **Level:** 1 · **File:** `src/interview/task8/task8.ts` · **Tests:** `npm run test:interview:8`

Some interviews give you code that doesn't work. Read it, run the tests, and fix one bug at a time.

## search(docs, query)

**REQUIREMENT:** The function is written, but it has 3 bugs. It must return the docs that contain **every** word of the query. Big and small letters are the same. The results are sorted by title, and the input list doesn't change.

**INPUT:** query `"Red car"`, docs:

```
{ title: "B", text: "a red car" }
{ title: "A", text: "My car is RED" }
{ title: "C", text: "a red apple" }
```

**OUTPUT:** the docs `A` and `B`
