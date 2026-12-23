# Typed Output

**Task ID:** SDK-002 · **File:** `src/ai-sdk/task2/task2.ts` · **Tests:** `npm run test:sdk:2` · **Try:** F5 or `npm run try:sdk:2` · **Real model:** `npm run try:sdk:2 1 real`

## REQUIREMENT

Write `readContact(email, model)`: the model reads an email and gives back the sender as an object. Call `generateText` once with `email` as `prompt` and `contactSchema` as the output schema (`output: Output.object({ schema: contactSchema })`). Return `result.output`: the object the model wrote, already checked against the schema.

When the model's answer does not match the schema, `generateText` throws a `NoObjectGeneratedError`. Don't catch it: `readContact` throws it too.

- `email`: the text of the email.
- `model`: the model. In the examples a fake one that answers the given text.

## Example 1

```text
INPUT:  email = "Hi, I am Ana from Acme."
        model = answers '{"name":"Ana","company":"Acme"}'
OUTPUT: { name: "Ana", company: "Acme" }
```

**Explanation:** the answer has a string `name` and a string `company`, so it matches `contactSchema`.

## Example 2

```text
INPUT:  email = "Hi, I am Ana."
        model = answers '{"name":"Ana"}'
OUTPUT: throws NoObjectGeneratedError
```

**Explanation:** `company` is missing, so the answer doesn't match `contactSchema`.

## Example 3

```text
INPUT:  email = "Boris here, from Globex."
        model = answers '{"name":"Boris","company":"Globex"}'
OUTPUT: { name: "Boris", company: "Globex" }
```

## Example 4

```text
INPUT:  email = "Who am I?"
        model = answers 'not JSON'
OUTPUT: throws NoObjectGeneratedError
```

**Explanation:** the answer is not JSON at all, so there is no object.

## See your logs

Put `console.log` in `task2.ts`, then run `npm run try:sdk:2` (or press **F5** in `task2.ts`): it runs Example 1. Another example: `npm run try:sdk:2 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:2 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
