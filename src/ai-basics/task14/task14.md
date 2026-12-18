# Summarize Old Messages

**Task ID:** BASIC-014 · **Level:** 1 · **File:** `src/ai-basics/task14/task14.ts` · **Tests:** `npm run test:basics:14`

BASIC-003 throws old messages away. A better way is to replace them with a short summary, so the model still knows what was said. This is called compaction, and every long-running agent does it.

## compact(messages, keep, llm)

**REQUIREMENT:**

1. If there are `keep` messages or fewer, return them and don't call the model.
2. Otherwise the last `keep` messages stay. Send the older ones to the model in one `user` message, one line per message: `<role>: <content>`.
3. Return the summary as a first `user` message with the content `Summary: <the model's text>`, then the last `keep` messages.

**INPUT:** `keep: 1`, the model answers `"The user is Ana."`

```
[ { role: "user",      content: "I am Ana" },
  { role: "assistant", content: "Hi Ana" },
  { role: "user",      content: "Who am I?" } ]
```

**The model gets:**

```
user: I am Ana
assistant: Hi Ana
```

**OUTPUT:**

```
[ { role: "user", content: "Summary: The user is Ana." },
  { role: "user", content: "Who am I?" } ]
```

`keep` is at least 1.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:14`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:14`, your logs are under every test, in the lines that start with `LOG:`.
