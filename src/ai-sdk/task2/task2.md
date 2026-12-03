# Typed Output

**Task ID:** SDK-002 · **Level:** 1 · **File:** `src/ai-sdk/task2/task2.ts` · **Tests:** `npm run test:sdk:2`

In BASIC-004 you checked the model's JSON yourself. The AI SDK does it for you: you give it a Zod schema, and you get back a typed object.

## readContact(email, model)

**REQUIREMENT:** Call `generateText` with the email as `prompt` and `contactSchema` as the output schema. Return the object. If the model's answer doesn't match the schema, let the SDK's error pass through.

**INPUT:** `"Hi, I am Ana from Acme."`, the model answers `{"name":"Ana","company":"Acme"}`

**OUTPUT:**

```
{ name: "Ana", company: "Acme" }
```
