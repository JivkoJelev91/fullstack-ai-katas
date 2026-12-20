# Prompting, RAG or Fine-Tuning

**Task ID:** FT-001 · **File:** `src/fine-tuning/task1/task1.ts` · **Tests:** `npm run test:ft:1`

## REQUIREMENT

RAG gives the model facts; fine-tuning teaches a style and needs many examples. Write `recommend(useCase)`: RAG is needed when `factsChange` is `true`; fine-tuning when `ownStyle` is `true` and there are at least 500 `examples`. Return `"both"`, `"rag"`, `"fine-tuning"`, or `"prompting"` when neither is needed.

## Example 1

```text
INPUT:  useCase = { factsChange: true, ownStyle: true, examples: 500 }
OUTPUT: "both"
```

## Example 2

```text
INPUT:  useCase = { factsChange: true, ownStyle: false, examples: 0 }
OUTPUT: "rag"
```

## Example 3

```text
INPUT:  useCase = { factsChange: false, ownStyle: true, examples: 500 }
OUTPUT: "fine-tuning"
```

## Example 4

```text
INPUT:  useCase = { factsChange: false, ownStyle: true, examples: 100 }
OUTPUT: "prompting"
```

**Explanation:** too few examples for fine-tuning.

## Example 5

```text
INPUT:  useCase = { factsChange: false, ownStyle: false, examples: 0 }
OUTPUT: "prompting"
```
