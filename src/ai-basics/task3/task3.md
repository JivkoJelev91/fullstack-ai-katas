# Fit the History

**Task ID:** BASIC-003 · **Level:** 1 · **File:** `src/ai-basics/task3/task3.ts` · **Tests:** `npm run test:basics:3`

A model can read only a limited number of tokens. When the conversation is too long, send only the **newest** messages.

## fitHistory(messages, maxTokens)

**REQUIREMENT:** Start from the last message and go back. Keep messages while their tokens together are at most `maxTokens`. Stop at the first message that doesn't fit. Return the kept messages in their original order.

**INPUT:**

```
messages:  [ { text: "A", tokens: 1 }, { text: "B", tokens: 5 }, { text: "C", tokens: 2 }, { text: "D", tokens: 3 } ]
maxTokens: 6
```

**OUTPUT:**

```
[ { text: "C", tokens: 2 }, { text: "D", tokens: 3 } ]
```

**Why:** D is 3. C makes it 5. B would make it 10, so we stop. A is not added, even though it is small: a conversation with a hole in the middle confuses the model.

No messages → `[]`.
