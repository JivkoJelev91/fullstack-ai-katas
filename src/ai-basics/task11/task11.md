# Answer from Sources

**Task ID:** BASIC-011 · **File:** `src/ai-basics/task11/task11.ts` · **Tests:** `npm run test:basics:11` · **Try:** F5 or `npm run try:basics:11` · **Real model:** `npm run try:basics:11 1 real`

## REQUIREMENT

RAG in one step: write `answerFromSources(question, sources, llm)`. No sources → return `"I don't know."` without calling the model (it would invent an answer). Otherwise call the model once with one `user` message and return its text. The message: one line per source `[<number>] <source>` numbered from 1, an empty line, then `Question: <question>`. `ask(llm, messages)` is ready in the starter: it sends the messages to the model and returns the text of its answer. A message is `{ role: "user", content: <text> }`, and `\n` in a text is a new line.

## Example 1

```text
INPUT:  question = "How long do refunds take?"
        sources  = ["Refunds take 5 days.", "Refunds are free."]
        llm      = answers "5 days [1]" to the message below; to any other message it answers "the model got: <what it got>"
OUTPUT: "5 days [1]"
```

**Explanation:** the model gets one message:

```text
[1] Refunds take 5 days.
[2] Refunds are free.

Question: How long do refunds take?
```

## Example 2

```text
INPUT:  question = "How long do refunds take?"
        sources  = []
        llm      = would answer "5 days [1]"
OUTPUT: "I don't know."
```

**Explanation:** no sources, so the model is not called.

## Example 3

```text
INPUT:  question = "Is shipping free?"
        sources  = ["Shipping is free over 50 EUR."]
        llm      = answers "Yes, over 50 EUR [1]" to the message below; to any other message it answers "the model got: <what it got>"
OUTPUT: "Yes, over 50 EUR [1]"
```

**Explanation:** one source, so one line:

```text
[1] Shipping is free over 50 EUR.

Question: Is shipping free?
```

## Example 4

```text
INPUT:  question = "Where is the office?"
        sources  = ["The office is in Sofia.", "It opens at 9.", "Parking is free."]
        llm      = answers "In Sofia [1]" to the message below; to any other message it answers "the model got: <what it got>"
OUTPUT: "In Sofia [1]"
```

**Explanation:** three sources, numbered 1 to 3:

```text
[1] The office is in Sofia.
[2] It opens at 9.
[3] Parking is free.

Question: Where is the office?
```

## See your logs

Put `console.log` anywhere in `task11.ts`, then run `npm run try:basics:11` (or open `task11.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:basics:11 2`.

**With a real model:** add `real` at the end: `npm run try:basics:11 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
