# Don't Pay Twice

**Task ID:** BASIC-021 · **Level:** 1 · **File:** `src/ai-basics/task21/task21.ts` · **Tests:** `npm run test:basics:21`

Many users ask the same question. Save the answer, and the next time you don't pay for the model.

## cachedAsk(question, cache, llm)

**REQUIREMENT:** `cache` is a `Map`: question → answer.

1. If the answer is in `cache`, return it and don't call the model.
2. Otherwise call the model, save the answer in `cache`, and return it.

**INPUT:** an empty `cache`, the model answers `"5 days"`

| Call | OUTPUT | Model calls |
| --- | --- | --- |
| `cachedAsk("How long?", cache, llm)` | `"5 days"` | 1 |
| the same call again | `"5 days"` | still 1 |
