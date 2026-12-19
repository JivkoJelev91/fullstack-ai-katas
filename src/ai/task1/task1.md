# Who Needs Help First

**Task ID:** AI-001 · **File:** `src/ai/task1/task1.ts` · **Tests:** `npm run test:ai:1`

## INPUT

`question`: the user's text. `plan`: `"free"` or `"paid"`. `llm`: the model, which answers with JSON like `{"priority":"high"}`.

## OUTPUT

`{ priority, human }`: the priority after your rules, and whether a person should answer.

| `plan` | The model says | OUTPUT |
| --- | --- | --- |
| free | urgent | `{ priority: "high", human: false }` |
| free | low | `{ priority: "low", human: false }` |
| paid | urgent | `{ priority: "urgent", human: true }` |
| paid | high | `{ priority: "high", human: true }` |
| paid | low | `{ priority: "low", human: false }` |

## EXPLANATION

1. Call the model once with `question`, and `JSON.parse` `answer.text` to get `priority`.
2. `plan` is `"free"` and `priority` is `"urgent"` → change it to `"high"`.
3. `human` is `true` only when `plan` is `"paid"` and `priority` is `"high"` or `"urgent"`.
