# Finish a Cut-Off Answer

**Task ID:** BASIC-022 · **Level:** 1 · **File:** `src/ai-basics/task22/task22.ts` · **Tests:** `npm run test:basics:22`

Every request has settings next to the messages. Two of them matter here:

- `maxTokens` is the most the model may write. When it reaches it, it stops in the middle of a sentence, and the answer has `stopReason: "max_tokens"` instead of `"end"`.
- `temperature` decides how random the answer is. `0` gives (almost) the same answer every time, which is what you want for facts and data. Higher values, like `0.9`, give more varied text.

When an answer was cut off, you don't throw it away. You send it back as the model's own message and ask it to go on.

## askUntilDone(llm, question)

**REQUIREMENT:** Ask the model the question and return the **whole** answer.

1. Call `llm.complete` with `model: "claude-haiku-5-5"`, `maxTokens: 50`, `temperature: 0` and the messages `[{ role: "user", content: question }]`. These three numbers are already in the starter.
2. If the answer has `stopReason: "end"`, return all the texts so far, joined without anything between them.
3. If it has `stopReason: "max_tokens"`, add two messages: `{ role: "assistant", content: <the text it wrote> }` and `{ role: "user", content: "Continue" }`. Call the model again with **all** messages and the same settings, and go back to step 2.

Call the model at most **3** times. If the third answer is cut off too, return the joined texts anyway.

**INPUT:** question `"Tell me about Paris."`

| Call | Messages sent | The model answers |
| --- | --- | --- |
| 1 | user `"Tell me about Paris."` | `"Paris is the capital"`, `stopReason: "max_tokens"` |
| 2 | user `"Tell me about Paris."`, assistant `"Paris is the capital"`, user `"Continue"` | `" of France."`, `stopReason: "end"` |

**OUTPUT:** `"Paris is the capital of France."`

**Calls:** `askUntilDone` is called **once**. Inside it the model is called **2 times**: it answers `"Paris is the capital"` the first time and `" of France."` the second time.

An answer that is not cut off needs one call: `"Hi!"` with `stopReason: "end"` → `"Hi!"`.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:22`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:22`, your logs are under every test, in the lines that start with `LOG:`.
