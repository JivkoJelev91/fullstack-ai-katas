# A Cache with a Limit

**Task ID:** INT-005 · **File:** `src/interview/task5/task5.ts` · **Tests:** `npm run test:interview:5` · **Try:** F5 or `npm run try:interview:5`

## REQUIREMENT

Asking a model costs money, so you keep the answers and give them again when the same question comes. But the memory is not endless. Write the class `AnswerCache`: `new AnswerCache(limit)` keeps at most `limit` answers.

- `set(question, answer)`: save the answer. If the question is already there, its answer is replaced.
- `get(question)`: return the saved answer, or `undefined` if there is none.
- If a new question comes and there are already `limit` answers, remove the one that was not used for the longest time. Both `get` and `set` of a question count as using it.

This is a "design" task, like LRU Cache on LeetCode: each example is a list of calls on one new cache: `["set", "a", "1"]` is `set("a", "1")`. OUTPUT is what every `get` returned, in order (`set` returns nothing).

## Example 1

```text
INPUT:  limit = 2
        calls = [ ["set", "a", "1"], ["set", "b", "2"], ["get", "a"], ["set", "c", "3"], ["get", "a"],
                  ["get", "b"], ["get", "c"] ]
OUTPUT: ["1", "1", undefined, "3"]
```

**Explanation:** before `set("c", ...)` the cache is full. `a` was just used by `get`, so `b` is the one not used for the longest time, and it is removed.

## Example 2

```text
INPUT:  limit = 2
        calls = [ ["set", "a", "1"], ["set", "b", "2"], ["set", "a", "new"], ["set", "c", "3"], ["get", "a"],
                  ["get", "b"], ["get", "c"] ]
OUTPUT: ["new", undefined, "3"]
```

**Explanation:** the second `set` of `a` replaces its answer and counts as using it, so `c` removes `b`.

## Example 3

```text
INPUT:  limit = 3
        calls = [ ["set", "a", "1"], ["set", "b", "2"], ["set", "c", "3"], ["set", "b", "two"], ["get", "a"],
                  ["set", "d", "4"], ["get", "a"], ["get", "b"], ["get", "c"], ["get", "d"] ]
OUTPUT: ["1", "1", "two", undefined, "4"]
```

**Explanation:** the second `set` of `b` only replaces its answer, so nothing is removed. Before `d` comes, `b` and then `a` were just used, so `c` is removed.

## Example 4

```text
INPUT:  limit = 1, calls = [ ["set", "a", "1"], ["get", "a"], ["set", "b", "2"], ["get", "a"], ["get", "b"] ]
OUTPUT: ["1", undefined, "2"]
```

**Explanation:** there is place for only one answer, so `b` removes `a`.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:interview:5` (or open `task5.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and what every `get` returned (OUTPUT). For another example, add its number: `npm run try:interview:5 2`.
