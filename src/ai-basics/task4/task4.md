# Read JSON from the Model

**Task ID:** BASIC-004 · **Level:** 1 · **File:** `src/ai-basics/task4/task4.ts` · **Tests:** `npm run test:basics:4`

You asked the model for JSON. It answers with **text**, and the text can be wrong. Check it before you use it.

## Explanation

Two steps, and both can fail:

1. `JSON.parse(text)` turns the text into a value. If the text is not JSON, it **throws**, so catch it.
2. `ticketSchema.safeParse(value)` checks the value. It never throws. It returns `{ success: true, data }` when the value is a ticket, and `{ success: false }` otherwise. `data` has only the fields of the schema: other fields are left out.

## readTicket(text)

**REQUIREMENT:** Return the ticket from the text, or `null` if the text is not a valid ticket. The result has only `category` and `urgent`, even when the model wrote more fields.

| Field | Rule |
| --- | --- |
| `category` | `"billing"`, `"bug"` or `"other"` |
| `urgent` | `true` or `false` |

The model sometimes puts the JSON between a first line ```` ```json ```` and a last line ```` ``` ````. That is valid too. The JSON between them can have several lines.

| INPUT | OUTPUT |
| --- | --- |
| `{"category":"bug","urgent":true}` | `{ category: "bug", urgent: true }` |
| `{"category":"billing","urgent":false}` between ```` ```json ```` and ```` ``` ```` | `{ category: "billing", urgent: false }` |
| `I can't help with that` | `null` |
| `{"category":"pizza","urgent":true}` | `null` |
| `{"category":"bug"}` | `null` |
| `{"category":"bug","urgent":true,"note":"crash"}` | `{ category: "bug", urgent: true }` (no `note`) |
