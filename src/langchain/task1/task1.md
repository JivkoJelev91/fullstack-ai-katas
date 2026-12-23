# Prompt, Model, Text

**Task ID:** LC-001 · **File:** `src/langchain/task1/task1.ts` · **Tests:** `npm run test:langchain:1` · **Try:** F5 or `npm run try:langchain:1` · **Real model:** `npm run try:langchain:1 real`

## REQUIREMENT

In LangChain you connect parts with `a.pipe(b)`: the result of `a` goes into `b`. Write `makeChain(model)`: return `prompt.pipe(model).pipe(new StringOutputParser())`, where the prompt is `ChatPromptTemplate.fromMessages([...])` with the system message `Translate to {language}.` and the human message `{text}`. `StringOutputParser` takes only the text from the answer.

## Example 1

```text
INPUT:  model = answers "Bonjour"
        chain.invoke({ language: "French", text: "Hello" })
OUTPUT: "Bonjour"
```

**Explanation:** the model gets system `Translate to French.` and human `Hello`.

## See your logs

Run `npm run try:langchain:1` (or open `task1.ts` and press **F5**). It invokes your chain once, with Example 1, and prints the answer.

**With a real model:** add `real` at the end: `npm run try:langchain:1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
