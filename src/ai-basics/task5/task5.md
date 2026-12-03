# Ask Again

**Task ID:** BASIC-005 · **Level:** 1 · **File:** `src/ai-basics/task5/task5.ts` · **Tests:** `npm run test:basics:5`

When the model's answer is invalid, show it the bad answer and ask once more. This fixes most bad answers. `readTicket` from BASIC-004 is already written for you.

## askForTicket(question, llm)

**REQUIREMENT:**

1. Call the model with one message: `{ role: "user", content: question }`.
2. If the answer is a valid ticket, return it.
3. If not, call the model a second time with three messages: the question, the bad answer as `assistant`, and a `user` message that says what is wrong (any text).
4. If the second answer is invalid too, throw an `Error` (any message).

| First answer | Second answer | Result |
| --- | --- | --- |
| `{"category":"bug","urgent":true}` | (no second call) | `{ category: "bug", urgent: true }` |
| `Sure!` | `{"category":"bug","urgent":true}` | `{ category: "bug", urgent: true }` |
| `Sure!` | `Sorry!` | throws an `Error` |
