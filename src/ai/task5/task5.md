# Ask Another Model

**Task ID:** AI-005 · **File:** `src/ai/task5/task5.ts` · **Tests:** `npm run test:ai:5` · **Try:** F5 or `npm run try:ai:5` · **Real model:** `npm run try:ai:5 1 real`

## REQUIREMENT

When one model is down, another one can answer. Write `askAny(question, models)`: ask the models in order, and return the first answer.

- A model answers → return its answer. The models after it are not asked.
- A model throws → ask the next one, with the same question.
- Every model throws → throw the error of the last one.

`ask(model, question)` is ready in the starter: `await ask(model, question)` gives the model's text, or throws the model's error if it is down. You don't use `complete` yourself: `ask` calls it for you. From outside you can't tell which model is down: you find out only by asking it.

- `question`: the user's question.
- `models`: the models, in order. Each one has `name` and `does` (what it does when you ask it), so `console.log(models[i])` shows them.

## Example 1

```text
INPUT:  question = "How?"
        models   = [modelA, modelB]
                   modelA: throws Error("A")
                   modelB: answers "Hello"
OUTPUT: "Hello"
```

**Explanation:** modelA is down, so modelB is asked, and its answer is returned.

## Example 2

```text
INPUT:  question = "Hi?"
        models   = [modelC, modelD]
                   modelC: answers "Hi there"
                   modelD: answers "Hey"
OUTPUT: "Hi there"
```

**Explanation:** modelC answers, so modelD is not asked.

## Example 3

```text
INPUT:  question = "Why?"
        models   = [modelE, modelF, modelG]
                   modelE: throws Error("E")
                   modelF: throws Error("F")
                   modelG: answers "Third"
OUTPUT: "Third"
```

**Explanation:** the first two are down, so modelG answers.

## Example 4

```text
INPUT:  question = "When?"
        models   = [modelH, modelI]
                   modelH: throws Error("H")
                   modelI: throws Error("I")
OUTPUT: throws Error("I")
```

**Explanation:** every model is down, so the error of the last one, modelI, is thrown.

## See your logs

Put `console.log` in `task5.ts`, then run `npm run try:ai:5` (or press **F5** in `task5.ts`): it runs Example 1. Another example: `npm run try:ai:5 2`. `console.log(models[i])` shows `{ name: 'modelA', does: 'throws Error("A")', complete: ... }`.

**With a real model:** add `real` at the end: `npm run try:ai:5 1 real`. The model on your computer (Ollama) answers instead of the models that answer, so the text can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
