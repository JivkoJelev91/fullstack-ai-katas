# Prompting, RAG or Fine-Tuning

**Task ID:** FT-001 · **Level:** 1 · **File:** `src/fine-tuning/task1/task1.ts` · **Tests:** `npm run test:ft:1`

RAG gives the model **facts**. Fine-tuning teaches it a **style**, and needs many examples. If you need neither, a good prompt is enough.

## recommend(useCase)

**REQUIREMENT:**

1. RAG is needed when `factsChange` is `true`.
2. Fine-tuning is needed when `ownStyle` is `true` and there are at least 500 `examples`.
3. Return `"both"`, `"rag"`, `"fine-tuning"`, or `"prompting"` when none is needed.

| factsChange | ownStyle | examples | OUTPUT |
| --- | --- | --- | --- |
| true | true | 500 | `"both"` |
| true | false | 0 | `"rag"` |
| false | true | 500 | `"fine-tuning"` |
| false | true | 100 | `"prompting"` (too few examples) |
| false | false | 0 | `"prompting"` |
