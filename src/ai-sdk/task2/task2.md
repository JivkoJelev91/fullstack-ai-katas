# Typed Output

**Task ID:** SDK-002 · **File:** `src/ai-sdk/task2/task2.ts` · **Tests:** `npm run test:sdk:2` · **Try:** F5 or `npm run try:sdk:2` · **Real model:** `npm run try:sdk:2 1 real`

## REQUIREMENT

Write `readContact(email, model)`. Call `generateText` **once** with `email` as `prompt` and `contactSchema` as the output schema (`output: Output.object({ schema: contactSchema })`). Return `result.output`: the object the model wrote, already checked against the schema.

When the model's answer does not match the schema, `generateText` throws a `NoObjectGeneratedError`. Don't catch it: `readContact` throws it too.

## Example 1

```text
INPUT:  email = "Hi, I am Ana from Acme."
        the model answers '{"name":"Ana","company":"Acme"}'
OUTPUT: { name: "Ana", company: "Acme" }
```

**Explanation:** the answer is JSON with a string `name` and a string `company`, so it matches `contactSchema` and is returned as an object.

## Example 2

```text
INPUT:  email = "Hi, I am Ana."
        the model answers '{"name":"Ana"}'
OUTPUT: throws NoObjectGeneratedError
```

**Explanation:** `company` is missing, so the answer doesn't match `contactSchema`. `generateText` throws, and so does `readContact`.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:sdk:2` (or open `task2.ts` and press **F5**). It calls `readContact` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:sdk:2 2`.

**With a real model:** add `real` at the end: `npm run try:sdk:2 1 real`. The model on your computer (Ollama) answers instead of the fake one, so the answer can differ from the example. The first line shows which model answers; without Ollama it is the fake one.
