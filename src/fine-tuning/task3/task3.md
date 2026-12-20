# What the Model Learns

**Task ID:** FT-003 · **File:** `src/fine-tuning/task3/task3.ts` · **Tests:** `npm run test:ft:3`

## REQUIREMENT

In training the model must learn the answers, not the questions; the label `-100` means "don't learn this". Write `makeLabels(tokens)`: one label per token: the token's `id` for an `assistant` token, `-100` for all others.

## Example 1

```text
INPUT:  tokens = [ { id: 11, role: "user" }, { id: 12, role: "user" }, { id: 13, role: "assistant" } ]
OUTPUT: [-100, -100, 13]
```
