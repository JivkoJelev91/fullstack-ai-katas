# Ask Again

**Task ID:** BASIC-005 · **File:** `src/ai-basics/task5/task5.ts` · **Tests:** `npm run test:basics:5` · **Try:** `npm run try:basics:5`

## INPUT

`question`: the user's text. `llm`: the model.

## OUTPUT

The ticket from the model's answer. If the first answer is not a ticket, ask the model once more. If the second is not a ticket either, throw an `Error`.

| First answer | Second answer | OUTPUT |
| --- | --- | --- |
| `{"category":"bug","urgent":true}` | (no second call) | `{ category: "bug", urgent: true }` |
| `Sure!` | `{"category":"bug","urgent":true}` | `{ category: "bug", urgent: true }` |
| `Sure!` | `Sorry!` | throws an `Error` |

## EXPLANATION

1. Call the model with `[{ role: "user", content: question }]`. `readTicket(answer.text)` (done for you) gives the ticket or `null`. Not `null` → return it.
2. Call the model again with three messages: `question` as `user`, the first `answer.text` as `assistant`, and a `user` message saying what is wrong (any text).
3. `readTicket` the second answer. Not `null` → return it. `null` → throw an `Error`.
