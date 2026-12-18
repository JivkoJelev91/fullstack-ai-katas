# The Training File

**Task ID:** FT-005 · **Level:** 1 · **File:** `src/fine-tuning/task5/task5.ts` · **Tests:** `npm run test:ft:5`

To fine-tune a chat model you upload a **JSONL** file: one JSON object per line, and every line is one whole example conversation. Every example has the same system message, then the question as a `user` message and the answer you want as an `assistant` message. From thousands of such lines the model learns to answer in your style.

## Explanation

- `JSON.stringify(value)` turns a value into JSON text on **one** line. A new line inside a text becomes `\n` in the JSON, so it can't break the file into wrong lines.
- JSONL is the JSON texts joined with a new line (`"\n"`), with no new line at the end.

## toJsonl(system, examples)

**REQUIREMENT:** Return the JSONL text: one line for every example, in order. Every line is the JSON of:

```
{ "messages": [ { "role": "system",    "content": system },
                { "role": "user",      "content": example.question },
                { "role": "assistant", "content": example.answer } ] }
```

The keys in this order: `messages`, and in every message `role`, then `content`. No examples → `""`.

**INPUT:**

```
system:   "You are a polite support agent."
examples: [ { question: "Where is my order?", answer: "It arrives tomorrow." },
            { question: "Can I return it?",   answer: "Yes, within 30 days." } ]
```

**OUTPUT** (two lines):

```
{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Where is my order?"},{"role":"assistant","content":"It arrives tomorrow."}]}
{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Can I return it?"},{"role":"assistant","content":"Yes, within 30 days."}]}
```

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:ft:5`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:ft:5`, your logs are under every test, in the lines that start with `LOG:`.
