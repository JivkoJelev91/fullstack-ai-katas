# Read JSON from the Model

**Task ID:** BASIC-004 · **Level:** 1 · **File:** `src/ai-basics/task4/task4.ts` · **Tests:** `npm run test:basics:4`

You asked the model for JSON. It answers with **text**, and the text can be wrong. Check it before you use it.

## readTicket(text)

**REQUIREMENT:** Return the ticket from the text, or `null` if the text is not a valid ticket.

| Field | Rule |
| --- | --- |
| `category` | `"billing"`, `"bug"` or `"other"` |
| `urgent` | `true` or `false` |

The model sometimes puts the JSON between a first line ```` ```json ```` and a last line ```` ``` ````. That is valid too.

| INPUT | OUTPUT |
| --- | --- |
| `{"category":"bug","urgent":true}` | `{ category: "bug", urgent: true }` |
| `{"category":"billing","urgent":false}` between ```` ```json ```` and ```` ``` ```` | `{ category: "billing", urgent: false }` |
| `I can't help with that` | `null` |
| `{"category":"pizza","urgent":true}` | `null` |
| `{"category":"bug"}` | `null` |
