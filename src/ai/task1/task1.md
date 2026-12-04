# Who Needs Help First

**Task ID:** AI-001 · **Level:** 2 · **File:** `src/ai/task1/task1.ts` · **Tests:** `npm run test:ai:1`

The model says how important a message is. Then your own rules decide what happens. The model never has the last word.

## triage(question, plan, llm)

**REQUIREMENT:**

1. Call the model with the question. It always answers with JSON like `{"priority":"high"}`.
2. If the `plan` is `"free"` and the priority is `"urgent"`, change the priority to `"high"`.
3. `human` is `true` only when the `plan` is `"paid"` and the priority is `"high"` or `"urgent"`.
4. Return `priority` and `human`.

| INPUT: plan | The model says | OUTPUT |
| --- | --- | --- |
| free | urgent | `{ priority: "high", human: false }` |
| free | low | `{ priority: "low", human: false }` |
| paid | urgent | `{ priority: "urgent", human: true }` |
| paid | high | `{ priority: "high", human: true }` |
| paid | low | `{ priority: "low", human: false }` |
