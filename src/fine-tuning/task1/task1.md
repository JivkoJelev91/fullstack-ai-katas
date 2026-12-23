# Prompting, RAG or Fine-Tuning

**Task ID:** FT-001 · **File:** `src/fine-tuning/task1/task1.ts` · **Tests:** `npm run test:ft:1` · **Try:** F5 or `npm run try:ft:1`

## REQUIREMENT

There are three ways to make a model better at your work:

- **Prompting:** you write better instructions. Always the first and cheapest thing to try.
- **RAG:** you find the right documents for every question and put them in the prompt. It gives the model facts, also facts that change.
- **Fine-tuning:** you train the model more, on your own examples. It teaches the model a style, and it needs many examples.

Write `recommend(useCase)`: return which one is needed.

- RAG is needed when `factsChange` is `true`.
- Fine-tuning is needed when `ownStyle` is `true` and there are at least 500 `examples`.
- Return `"both"` when both are needed, `"rag"` or `"fine-tuning"` when only one is, and `"prompting"` when neither is.

## Example 1

```text
INPUT:  useCase = { factsChange: true, ownStyle: true, examples: 500 }
OUTPUT: "both"
```

**Explanation:** exactly 500 examples is enough.

## Example 2

```text
INPUT:  useCase = { factsChange: true, ownStyle: false, examples: 40 }
OUTPUT: "rag"
```

**Explanation:** the facts change, and there is no special style.

## Example 3

```text
INPUT:  useCase = { factsChange: false, ownStyle: true, examples: 800 }
OUTPUT: "fine-tuning"
```

**Explanation:** a special style, and 800 examples to teach it.

## Example 4

```text
INPUT:  useCase = { factsChange: false, ownStyle: true, examples: 499 }
OUTPUT: "prompting"
```

**Explanation:** 499 examples are too few for fine-tuning, and the facts don't change.

## Example 5

```text
INPUT:  useCase = { factsChange: false, ownStyle: false, examples: 5000 }
OUTPUT: "prompting"
```

**Explanation:** many examples don't matter when no special style is needed.

## Example 6

```text
INPUT:  useCase = { factsChange: true, ownStyle: true, examples: 120 }
OUTPUT: "rag"
```

**Explanation:** the facts change; 120 examples are too few for fine-tuning.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:ft:1` (or open `task1.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:ft:1 2`.
