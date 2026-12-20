# Stop at the Budget

**Task ID:** BACKEND-014 · **Level:** 1 · **File:** `src/backend/task14/task14.ts` · **Tests:** `npm run test:backend:14`

Every user has a budget. When it is used up, you don't call the model any more.

## ask(userId, question, llm, spent, budget)

**REQUIREMENT:** `spent` is a `Map`: user id → how many cents this user has spent (nothing yet for a new user).

1. If the user has already spent `budget` or more, throw an `Error` (any message). Don't call the model.
2. Call the model with the question.
3. Add the cost of the call to what the user has spent. `costOf(answer)` is written for you: it gives the cost in cents (here 1 cent per token, input and output together).
4. Return the answer.

Each example is **one** call of `ask`, with `budget` = 5. Every answer has 1 input and 2 output tokens, so every model call costs 3 cents. What is in `spent` before the call is part of its INPUT.

### Example 1

```text
INPUT:  userId = "ann", spent = {} (Ann has spent nothing)
OUTPUT: "Hello!" (the model's answer)
```

0 is less than 5, so the model is called. After the call, `spent` has ann → 3.

### Example 2

```text
INPUT:  userId = "ann", spent = { ann → 4 }
OUTPUT: "Hello!"
```

4 is still less than 5, so the model is called. After the call, `spent` has ann → 7 (more than 5 is possible: the check is before the call).

### Example 3

```text
INPUT:  userId = "ann", spent = { ann → 5 }
OUTPUT: throws an Error
```

Ann has spent 5, which is the budget, so the model is not called and `spent` stays ann → 5.
