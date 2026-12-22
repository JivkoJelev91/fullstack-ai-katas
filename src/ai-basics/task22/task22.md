# Finish a Cut-Off Answer

**Task ID:** BASIC-022 · **File:** `src/ai-basics/task22/task22.ts` · **Tests:** `npm run test:basics:22` · **Try:** F5 or `npm run try:basics:22` · **Real model:** `npm run try:basics:22 1 real`

## REQUIREMENT

`maxTokens` is the most tokens the model may write in **one** call. When it reaches that limit, it stops mid-sentence with `stopReason: "max_tokens"` (the answer is cut off); when it has said everything, `stopReason` is `"end"`. Every new call has the full `maxTokens` again.

Write `askUntilDone(llm, question)`:
- Call the model with `[{ role: "user", content: question }]` and the settings from the starter, and keep its text.
- `"end"`: the answer is complete, return all texts so far, joined with nothing between them.
- `"max_tokens"`: add `{ role: "assistant", content: <its text> }` and `{ role: "user", content: "Continue" }` to the messages and call again with all messages. The model then writes the next part.
- Repeat this at most 3 calls in total (`MAX_CALLS`). If the third answer is cut off too, return what you have.

Each example is one call of `askUntilDone`. `answers` is not an argument: it is what the fake model returns, one answer per model call, in order.

## Example 1

```text
INPUT:  question = "Tell me about Paris."
        answers  = ["Paris is the capital" (max_tokens), " of France." (end)]
OUTPUT: "Paris is the capital of France."
```

**Explanation:** Call 1 sends only the question and gets `"Paris is the capital"` with `"max_tokens"`: it hit the limit, so the answer is cut off. You add the assistant message `"Paris is the capital"` and the user message `"Continue"`, so call 2 sends 3 messages. The model continues where it stopped and returns `" of France."` with `"end"`: done. Both texts joined give the OUTPUT.

## Example 2

```text
INPUT:  question = "Q"
        answers  = ["Done." (end)]
OUTPUT: "Done."
```

**Explanation:** Call 1 returns `"Done."` with `"end"`, so the answer is complete after one call and you return it.

## Example 3

```text
INPUT:  question = "Letters"
        answers  = ["a" (max_tokens), "b" (max_tokens), "c" (max_tokens), "d" (end)]
OUTPUT: "abc"
```

**Explanation:** Calls 1, 2 and 3 are all cut off, so after each one you add the two messages and call again; the text grows `"a"` → `"ab"` → `"abc"`. Call 3 is the limit (`MAX_CALLS = 3`), so you stop and return `"abc"`; `"d"` is never asked for.

## See your logs

Put `console.log` anywhere in `task22.ts`, then run `npm run try:basics:22` (or open `task22.ts` and press **F5**). It calls `askUntilDone` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:22 2`.

**With a real model:** add `real` at the end: `npm run try:basics:22 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
