# Build the Messages

**Task ID:** BASIC-001 · **File:** `src/ai-basics/task1/task1.ts` · **Tests:** `npm run test:basics:1` · **Try:** F5 or `npm run try:basics:1`

## REQUIREMENT

A model has no memory, so every call sends the whole conversation again. Write `buildMessages(systemPrompt, history, question)`: return one array with the system message, then all of `history` in the same order, then `question` as a `user` message. Don't change the `history` array.

## Example 1

```text
INPUT:  systemPrompt = "Be short."
        history      = [ { role: "user", content: "Hi" }, { role: "assistant", content: "Hello!" } ]
        question     = "What is RAG?"
OUTPUT: [ { role: "system",    content: "Be short." },
          { role: "user",      content: "Hi" },
          { role: "assistant", content: "Hello!" },
          { role: "user",      content: "What is RAG?" } ]
```

**Explanation:** system first, then the 2 old messages, then the question.

## Example 2

```text
INPUT:  systemPrompt = "Be short.", history = [], question = "What is RAG?"
OUTPUT: [ { role: "system", content: "Be short." },
          { role: "user",   content: "What is RAG?" } ]
```

**Explanation:** no history, so only the system message and the question.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:basics:1` (or open `task1.ts` and press **F5**). It calls `buildMessages` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:1 2`.
