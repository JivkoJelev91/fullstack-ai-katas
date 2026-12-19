# Read JSON from the Model

**Task ID:** BASIC-004 · **Level:** 1 · **File:** `src/ai-basics/task4/task4.ts` · **Tests:** `npm run test:basics:4`

## INPUT

`text`: the model's answer, a string. It should contain a ticket in JSON.

## OUTPUT

The ticket `{ category, urgent }`, or `null` when `text` is not a correct ticket.

- `category`: `"billing"`, `"bug"` or `"other"`
- `urgent`: `true` or `false` (the text `"true"` in quotes is not correct)
- no other fields, even when the model wrote more

| INPUT | OUTPUT |
| --- | --- |
| `{"category":"bug","urgent":true}` | `{ category: "bug", urgent: true }` |
| `{"category":"bug","urgent":true,"note":"crash"}` | `{ category: "bug", urgent: true }` |
| the same JSON with a ```` ```json ```` line before it and a ```` ``` ```` line after it (see below) | the ticket |
| `I can't help with that` | `null` |
| `""` (empty) | `null` |
| `{"category":"pizza","urgent":true}` | `null` |
| `{"category":"bug"}` | `null` |
| `{"urgent":true}` | `null` |
| `{"category":"bug","urgent":"true"}` | `null` |
| `["bug", true]` | `null` |
| `null` | `null` |

## EXPLANATION

**The idea:** `JSON.parse` turns the text into a value only so that `safeParse` can check it. What you return is what `safeParse` checked: its `data`.

Models often wrap JSON like this. The first and the last line are not JSON:

````
```json
{
  "category": "other",
  "urgent": true
}
```
````

Your function gets it as one string with `\n` between the lines.

**`JSON.parse(text)`** turns text into a value. When the text is not JSON, it does not return `null`: it **throws** an error. Put it in `try { }`; the code in `catch { }` runs when it throws.

**`ticketSchema.safeParse(value)`** checks if a value is a ticket. It never throws. It returns `{ success: true, data }` when it is a ticket, where `data` has only `category` and `urgent`, and `{ success: false }` for anything else.

The steps, in this order:

1. If `text` starts with ```` ``` ````, remove its first line (the whole ```` ```json ````) and its last line (```` ``` ````).
2. `JSON.parse` the result. If it throws → `null`.
3. `safeParse` the parsed value. If `success` is `false` → `null`.
4. Return `data`.

The tests check only what `readTicket` returns, so write each step your own way.

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:4`. It runs only your function with examples from the table, without the tests, and prints your logs, `OUTPUT` and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:4`, your logs are under every test, in the lines that start with `LOG:`.
