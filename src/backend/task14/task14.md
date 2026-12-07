# Stop at the Budget

**Task ID:** BACKEND-014 · **Level:** 1 · **File:** `src/backend/task14/task14.ts` · **Tests:** `npm run test:backend:14`

Every user has a budget. When it is used up, you don't call the model any more.

## ask(userId, question, llm, spent, budget)

**REQUIREMENT:** `spent` is a `Map`: user id → how many cents this user has spent (nothing yet for a new user).

1. If the user has already spent `budget` or more, throw an `Error` (any message). Don't call the model.
2. Call the model with the question.
3. Add the cost of the call to what the user has spent. `costOf(answer)` is written for you: it gives the cost in cents (here 1 cent per token, input and output together).
4. Return the answer.

**INPUT and OUTPUT:** `budget` is 5, every answer has 1 input and 2 output tokens, so every call costs 3

| Call | OUTPUT | `spent` after it |
| --- | --- | --- |
| Ann, 1st | the answer | `ann → 3` |
| Ann, 2nd | the answer (3 is less than 5) | `ann → 6` |
| Ann, 3rd | an `Error`, no model call | `ann → 6` |
