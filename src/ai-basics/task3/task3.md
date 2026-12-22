# Fit the History

**Task ID:** BASIC-003 · **File:** `src/ai-basics/task3/task3.ts` · **Tests:** `npm run test:basics:3` · **Try:** F5 or `npm run try:basics:3`

## REQUIREMENT

A model reads only a limited number of tokens, so send only the newest messages. Write `fitHistory(messages, maxTokens)`: go from the last message back, keep messages while their tokens together are at most `maxTokens`, and stop at the first one that doesn't fit. Return the kept messages in their original order.

## Example 1

```text
INPUT:  messages  = [ { text: "A", tokens: 1 }, { text: "B", tokens: 5 }, { text: "C", tokens: 2 }, { text: "D", tokens: 3 } ]
        maxTokens = 6
OUTPUT: [ { text: "C", tokens: 2 }, { text: "D", tokens: 3 } ]
```

**Explanation:** D = 3, plus C = 5, plus B would be 10 > 6, so stop. A is not added even though it is small: a hole in the middle confuses the model.

## Example 2

```text
INPUT:  messages = same as Example 1, maxTokens = 10
OUTPUT: [ { text: "B", tokens: 5 }, { text: "C", tokens: 2 }, { text: "D", tokens: 3 } ]
```

**Explanation:** 3 + 2 + 5 = 10, exactly `maxTokens`, so B fits.

## Example 3

```text
INPUT:  messages = same as Example 1, maxTokens = 11
OUTPUT: [ { text: "A", tokens: 1 }, { text: "B", tokens: 5 }, { text: "C", tokens: 2 }, { text: "D", tokens: 3 } ]
```

**Explanation:** 3 + 2 + 5 + 1 = 11: everything fits.

## Example 4

```text
INPUT:  messages = same as Example 1, maxTokens = 2
OUTPUT: []
```

**Explanation:** the last message, D, is already 3 > 2.

## Example 5

```text
INPUT:  messages = [], maxTokens = 6
OUTPUT: []
```

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:basics:3` (or open `task3.ts` and press **F5**). It calls `fitHistory` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:3 2`.
