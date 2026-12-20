# Finish a Cut-Off Answer

**Task ID:** BASIC-022 · **File:** `src/ai-basics/task22/task22.ts` · **Tests:** `npm run test:basics:22` · **Try:** F5 or `npm run try:basics:22`

## REQUIREMENT

When the model reaches `maxTokens` it stops mid-sentence with `stopReason: "max_tokens"` (instead of `"end"`). Write `askUntilDone(llm, question)`: call the model with `[{ role: "user", content: question }]` and the settings from the starter. If the answer is cut off, add `{ role: "assistant", content: <its text> }` and `{ role: "user", content: "Continue" }` and call again with all messages. Return all texts joined with nothing between them. At most 3 calls; if the third is cut off too, return what you have.

## Example 1

```text
INPUT:  question = "Tell me about Paris."
        the model answers: "Paris is the capital" (max_tokens), then " of France." (end)
OUTPUT: "Paris is the capital of France."
```

**Explanation:** call 2 gets 3 messages: the question, `"Paris is the capital"` (assistant), `"Continue"` (user).

## Example 2

```text
INPUT:  question = "Q", the model answers "Done." (end)
OUTPUT: "Done."
```

**Explanation:** not cut off, so one call.

## Example 3

```text
INPUT:  question = "Letters", the model answers "a", "b", "c" (all max_tokens), then would answer "d"
OUTPUT: "abc"
```

**Explanation:** 3 calls is the limit, so "d" is never asked for.

## See your logs

Put `console.log` anywhere in `task22.ts`, then run `npm run try:basics:22` (or open `task22.ts` and press **F5**). It calls `askUntilDone` once, with Example 1, and shows only your `console.log`.
