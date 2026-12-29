# Prompt, Model, Text

**Task ID:** LC-001 · **File:** `src/langchain/task1/task1.ts` · **Tests:** `npm run test:langchain:1` · **Try:** F5 or `npm run try:langchain:1` · **Real model:** `npm run try:langchain:1 real`

## REQUIREMENT

In LangChain you build a chain from ready parts. Each part has `invoke(input)`, and `a.pipe(b)` makes one new part: what `a` returns goes into `b`. Write `makeChain(model)`: return a chain of three parts, in this order:

1. A prompt with two messages: a system message `Translate to {language}.` and a human message `{text}` ("human" is LangChain's name for `user`). LangChain puts the values of the input in the place of `{language}` and `{text}`.
2. `model`, which gets the messages and answers with a message.
3. A `StringOutputParser`, which takes only the text from that message.

Each example calls `makeChain(model).invoke(input)`. If the model gets other messages, it answers `the model got: <the messages>`, so you see the mistake in OUTPUT.

## Example 1

```text
INPUT:  model = answers "Bonjour" to { role: "system", content: "Translate to French." }, { role: "user", content: "Hello" }
        input = { language: "French", text: "Hello" }
OUTPUT: "Bonjour"
```

**Explanation:** the prompt makes the two messages, the model answers with a message, and the parser gives its text.

## Example 2

```text
INPUT:  model = answers "Danke" to { role: "system", content: "Translate to German." }, { role: "user", content: "Thank you" }
        input = { language: "German", text: "Thank you" }
OUTPUT: "Danke"
```

**Explanation:** the same chain with other values.

## Example 3

```text
INPUT:  model = answers "Buonanotte" to { role: "system", content: "Translate to Italian." }, { role: "user", content: "Good night" }
        input = { language: "Italian", text: "Good night" }
OUTPUT: "Buonanotte"
```

**Explanation:** `{language}` becomes `Italian` and `{text}` becomes `Good night`. The model answers with a message, and the chain returns only its text.

## See your logs

Put `console.log` anywhere in `task1.ts`, then run `npm run try:langchain:1` (or open `task1.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:langchain:1 2`.

**With a real model:** add `real` at the end: `npm run try:langchain:1 real`. The model on your computer (Ollama) answers instead of the fake one, so log the result of the chain to see it. The first line shows which model answers; without Ollama it is the fake one.
