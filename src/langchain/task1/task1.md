# Prompt, Model, Text

**Task ID:** LC-001 · **Level:** 1 · **File:** `src/langchain/task1/task1.ts` · **Tests:** `npm run test:langchain:1`

In LangChain you connect parts with `pipe`. The result of one part goes into the next one.

## Explanation

| What | What it does |
| --- | --- |
| `ChatPromptTemplate.fromMessages([...])` | a prompt with places to fill, like `{name}`. Every message is a pair: `"system"` or `"human"`, and the text |
| `a.pipe(b)` | the result of `a` goes into `b` |
| `new StringOutputParser()` | takes only the text from the model's answer |

## makeChain(model)

**REQUIREMENT:** Return a chain. The system message is `Translate to {language}.`, and the human message is `{text}`.

**INPUT:** `{ language: "French", text: "Hello" }`

| OUTPUT | |
| --- | --- |
| The model gets | system: `Translate to French.`, human: `Hello` |
| The model answers `Bonjour` | the chain returns `"Bonjour"` |
