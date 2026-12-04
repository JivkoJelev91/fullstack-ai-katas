# Clean the Examples

**Task ID:** FT-002 · **Level:** 1 · **File:** `src/fine-tuning/task2/task2.ts` · **Tests:** `npm run test:ft:2`

For fine-tuning you send a file with examples. Every line is one JSON. Bad and repeated lines make the model worse.

## cleanExamples(file)

**REQUIREMENT:** Read every line as JSON. Skip a line that is not valid JSON. Skip a line whose `question` you already have. Return the rest.

**INPUT:**

```text
{"question":"Hi","answer":"Hello"}
{not json
{"question":"Hi","answer":"Hey"}
{"question":"Bye","answer":"See you"}
```

**OUTPUT:**

```ts
[ { question: "Hi", answer: "Hello" }, { question: "Bye", answer: "See you" } ]
```
