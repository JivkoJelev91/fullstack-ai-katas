# Ask Another Model

**Task ID:** AI-005 · **File:** `src/ai/task5/task5.ts` · **Tests:** `npm run test:ai:5` · **Try:** F5 or `npm run try:ai:5` · **Real model:** `npm run try:ai:5 1 real`

## REQUIREMENT

Write `askAny(question, models)`. When one model is down, another one can answer, so ask the models in order:

- A model answers → return its answer. The models after it are not asked.
- A model throws → ask the next one, with the same question.
- Every model throws → throw the error of the last one. Each model is asked once.

`ask(model, messages)` is ready in the starter.

## Example 1

```text
INPUT:  question = "How?"
        models: the first throws Error("A"), the second answers "Hello"
OUTPUT: "Hello"
```

**Explanation:** the first model is asked with `[{ role: "user", content: "How?" }]` and throws. So the second is asked with the same messages, answers `"Hello"`, and that is returned.

## Example 2

```text
INPUT:  question = "Why?"
        models: the first throws, the second throws, the third answers "Third"
OUTPUT: "Third"
```

**Explanation:** the first two are down, so the third gets the question and its answer is returned.

## Example 3

```text
INPUT:  question = "When?"
        models: the first throws Error("A"), the second throws Error("B")
OUTPUT: throws Error("B")
```

**Explanation:** every model is down, so the last one's error is thrown.

## See your logs

Put `console.log` anywhere in `task5.ts`, then run `npm run try:ai:5` (or open `task5.ts` and press **F5**). It calls `askAny` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:ai:5 2`.

**With a real model:** add `real` at the end: `npm run try:ai:5 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
