# Ask Another Model

**Task ID:** AI-005 · **File:** `src/ai/task5/task5.ts` · **Tests:** `npm run test:ai:5`

## REQUIREMENT

Write `askAny(question, models)`. When one model is down, another one can answer, so ask the models in order:

- A model answers → return its answer. The models after it are not asked.
- A model throws → ask the next one, with the same question.
- Every model throws → throw the error of the last one. Each model is asked once.

`ask(model, messages)` is ready in the starter.

## INPUT

`question`: what the user wrote. `models`: a list of models; you only pass each one to `ask`.

## OUTPUT

The first answer.

## EXPLANATION

Each example is one call of `askAny`. Inside it each model is called at most once.

### Example 1

```text
INPUT:  question = "How?"
        models: the first throws Error("A"), the second answers "Hello"
OUTPUT: "Hello"
```

The first model is asked with `[{ role: "user", content: "How?" }]` and throws. So the second is asked with the same messages, answers `"Hello"`, and that is returned.

### Example 2

```text
INPUT:  question = "Why?"
        models: the first throws, the second throws, the third answers "Third"
OUTPUT: "Third"
```

The first two are down, so the third gets the question and its answer is returned.
