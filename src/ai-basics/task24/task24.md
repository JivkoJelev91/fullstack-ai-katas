# Examples in the Prompt

**Task ID:** BASIC-024 · **Level:** 1 · **File:** `src/ai-basics/task24/task24.ts` · **Tests:** `npm run test:basics:24`

Telling the model *how* to answer often isn't enough: it adds a sentence, a dot or a capital letter. It follows **examples** much better. This is called *few-shot*: before the real question you show it a few questions with the answers you want, as if it had already answered them.

Every example becomes two messages: the question as a `user` message, and the right answer as an `assistant` message. The model sees them as its own earlier answers and repeats their form.

## buildMessages(instructions, examples, question)

**REQUIREMENT:** Return the messages in this order:

1. `{ role: "system", content: instructions }`
2. For every example, in the given order: `{ role: "user", content: example.input }`, then `{ role: "assistant", content: example.output }`
3. `{ role: "user", content: question }`

No examples → only the system message and the question.

**INPUT:**

```
instructions: "Answer with one word: positive or negative."
examples:     [ { input: "I love it", output: "positive" },
                { input: "It broke after a day", output: "negative" } ]
question:     "Best purchase this year"
```

**OUTPUT:**

```
[ { role: "system",    content: "Answer with one word: positive or negative." },
  { role: "user",      content: "I love it" },
  { role: "assistant", content: "positive" },
  { role: "user",      content: "It broke after a day" },
  { role: "assistant", content: "negative" },
  { role: "user",      content: "Best purchase this year" } ]
```

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:24`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:24`, your logs are under every test, in the lines that start with `LOG:`.
