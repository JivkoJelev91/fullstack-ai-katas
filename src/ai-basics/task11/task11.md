# Answer from Sources

**Task ID:** BASIC-011 · **File:** `src/ai-basics/task11/task11.ts` · **Tests:** `npm run test:basics:11` · **Try:** F5 or `npm run try:basics:11`

## REQUIREMENT

Write `answerFromSources(question, sources, llm)`. This is RAG in one step: put the texts you found in the message, and let the model answer from them.

- `sources` is empty → return `"I don't know."` and don't call the model (it would invent an answer).
- Otherwise call the model **once** with one `user` message, and return its text. The message is: one line per source, `[<number>] <source>`, numbered from 1; then an empty line; then `Question: <question>`.

`ask(llm, messages)` is ready in the starter: it sends messages to the model and returns its text.

## INPUT

`question`: what the user asks. `sources`: the texts that were found. `llm`: the model; you only pass it to `ask`.

## OUTPUT

The model's text, or `"I don't know."`.

## EXPLANATION

Each example is one call of `answerFromSources`.

### Example 1

```text
INPUT:  question = "How long do refunds take?"
        sources  = ["Refunds take 5 days.", "Refunds are free."]
        the model answers "5 days [1]"
OUTPUT: "5 days [1]"
```

There are sources, so the model gets one `user` message with this content:

```text
[1] Refunds take 5 days.
[2] Refunds are free.

Question: How long do refunds take?
```

Its answer, `"5 days [1]"`, is returned.

### Example 2

```text
INPUT:  question = "How long do refunds take?", sources = []
OUTPUT: "I don't know."
```

No sources, so the model is not called.

## See your logs

Open `task11.ts` and press **F5**. It calls `answerFromSources` once, with Example 1, and shows only your `console.log`.
