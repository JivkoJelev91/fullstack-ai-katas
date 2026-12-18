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
| `urgent` | `true` or `false`, without quotes: the text `"true"` is not valid |

The JSON must be an object with these two fields. Any other JSON (`null`, a list, a number) → `null`. An empty text → `null`.

The model sometimes puts the JSON between a first line ```` ```json ```` and a last line ```` ``` ````. That is valid too. The JSON between them can have several lines.

| INPUT | OUTPUT |
| --- | --- |
| `{"category":"bug","urgent":true}` | `{ category: "bug", urgent: true }` |
| `{"category":"billing","urgent":false}` between ```` ```json ```` and ```` ``` ```` | `{ category: "billing", urgent: false }` |
| `I can't help with that` | `null` |
| `{"category":"pizza","urgent":true}` | `null` |
| `{"category":"bug"}` | `null` |
| `{"category":"bug","urgent":"true"}` | `null` (`"true"` is a text, not `true`) |
| `["bug", true]` | `null` (a list, not an object) |
| `{"category":"bug","urgent":true,"note":"crash"}` | `{ category: "bug", urgent: true }` (no `note`) |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:4`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:4`, your logs are under every test, in the lines that start with `LOG:`.
