# Read JSON from the Model

**Task ID:** BASIC-004 · **File:** `src/ai-basics/task4/task4.ts` · **Tests:** `npm run test:basics:4` · **Try:** `npm run try:basics:4`

## INPUT

`text`: the model's answer, a string with a ticket in JSON. Sometimes between a line ```` ```json ```` and a line ```` ``` ````.

## OUTPUT

`{ category, urgent }` with only these two fields, or `null` if `text` is not a correct ticket.

| INPUT | OUTPUT |
| --- | --- |
| `{"category":"bug","urgent":true,"note":"crash"}` | `{ category: "bug", urgent: true }` |
| ```` ```json ```` `{"category":"billing","urgent":false}` ```` ``` ```` | `{ category: "billing", urgent: false }` |
| `I can't help with that` | `null` |
| `{"category":"pizza","urgent":true}` | `null` |

## EXPLANATION

1. Remove the ```` ```json ```` line and the ```` ``` ```` line, if they are there.
2. `JSON.parse` the text inside `try`. It throws when the text is not JSON → return `null`.
3. `ticketSchema.safeParse` the result. `success` is `false` → return `null`. Otherwise return its `data`.
