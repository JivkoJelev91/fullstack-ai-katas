# Build the Messages

**Task ID:** BASIC-001 · **Level:** 1 · **File:** `src/ai-basics/task1/task1.ts` · **Tests:** `npm run test:basics:1`

A model has no memory. Every call must send the whole conversation again: first the system prompt, then the old messages, then the new question.

## buildMessages(systemPrompt, history, question)

**REQUIREMENT:** Return one array: the system message, all messages from `history` in the same order, and the question as a `user` message. Don't change the `history` array.

**INPUT:**

```
systemPrompt: "Be short."
history:      [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
question:     "What is RAG?"
```

**OUTPUT:**

```
[ { role: "system",    content: "Be short." },
  { role: "user",      content: "Hi" },
  { role: "assistant", content: "Hello!" },
  { role: "user",      content: "What is RAG?" } ]
```

With an empty `history`, the output has only the system message and the question.
