# Answer from Sources

**Task ID:** BASIC-011 · **Level:** 1 · **File:** `src/ai-basics/task11/task11.ts` · **Tests:** `npm run test:basics:11`

RAG in one step: put the texts you found in the message, and let the model answer from them. When you found nothing, don't ask the model at all, because it would invent an answer.

## answerFromSources(question, sources, llm)

**REQUIREMENT:**

1. If `sources` is empty, return `"I don't know."` and don't call the model.
2. Otherwise call the model with one `user` message: every source on its own line with its number, an empty line, and the question.
3. Return the model's text.

**INPUT:**

```
question: "How long do refunds take?"
sources:  [ "Refunds take 5 days.", "Refunds are free." ]
```

**OUTPUT:** the content of the `user` message

```
[1] Refunds take 5 days.
[2] Refunds are free.

Question: How long do refunds take?
```
