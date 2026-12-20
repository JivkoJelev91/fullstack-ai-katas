# Prompt, Model, Text

**Task ID:** LC-001 · **File:** `src/langchain/task1/task1.ts` · **Tests:** `npm run test:langchain:1`

## REQUIREMENT

In LangChain you connect parts with `a.pipe(b)`: the result of `a` goes into `b`. Write `makeChain(model)`: return `prompt.pipe(model).pipe(new StringOutputParser())`, where the prompt is `ChatPromptTemplate.fromMessages([...])` with the system message `Translate to {language}.` and the human message `{text}`. `StringOutputParser` takes only the text from the answer.

## Example 1

```text
INPUT:  chain.invoke({ language: "French", text: "Hello" }), the model answers "Bonjour"
OUTPUT: "Bonjour"
```

**Explanation:** the model gets system `Translate to French.` and human `Hello`.
