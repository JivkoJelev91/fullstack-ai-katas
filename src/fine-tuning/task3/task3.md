# What the Model Learns

**Task ID:** FT-003 · **File:** `src/fine-tuning/task3/task3.ts` · **Tests:** `npm run test:ft:3` · **Try:** F5 or `npm run try:ft:3`

## REQUIREMENT

A model reads text as tokens: small pieces of text, each with a number, its `id`. In fine-tuning the model sees a whole conversation, but it must learn to write only the assistant's part, not the questions of the user. You tell it with labels: a list with one number for every token.

Write `makeLabels(tokens)`: return one label for every token, in the same order.

- The token is written by the `"assistant"` → its label is the token's `id` (learn this).
- The token is from anyone else (`"system"` or `"user"`) → its label is `-100` (don't learn this). The number -100 is a convention of the training libraries.

## Example 1

```text
INPUT:  tokens = [{ id: 11, role: "user" }, { id: 12, role: "user" }, { id: 13, role: "assistant" }]
OUTPUT: [-100, -100, 13]
```

**Explanation:** the first two tokens are the question; only token 13 is the answer.

## Example 2

```text
INPUT:  tokens = [
                   { id: 7, role: "system" },
                   { id: 21, role: "user" },
                   { id: 35, role: "assistant" },
                   { id: 36, role: "assistant" },
                 ]
OUTPUT: [-100, -100, 35, 36]
```

**Explanation:** the system prompt is not learned either.

## Example 3

```text
INPUT:  tokens = [
                   { id: 41, role: "user" },
                   { id: 52, role: "assistant" },
                   { id: 43, role: "user" },
                   { id: 54, role: "assistant" },
                   { id: 55, role: "assistant" },
                 ]
OUTPUT: [-100, 52, -100, 54, 55]
```

**Explanation:** a conversation with two answers: both are learned.

## See your logs

Put `console.log` anywhere in `task3.ts`, then run `npm run try:ft:3` (or open `task3.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:ft:3 2`.
