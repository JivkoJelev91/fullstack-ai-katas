# Read JSON from the Model

**Task ID:** BASIC-004 · **File:** `src/ai-basics/task4/task4.ts` · **Tests:** `npm run test:basics:4` · **Try:** `npm run try:basics:4`

## REQUIREMENT

Write `readTicket(text)`. The model was asked to answer with a ticket in JSON. Turn its answer into a ticket with only the fields `category` and `urgent`, or return `null` if the answer is not a correct ticket. Sometimes the JSON is between a line ```` ```json ```` and a line ```` ``` ````. `ticketSchema` in the starter says what a correct ticket is.

## INPUT

`text`: the model's answer, a string.

## OUTPUT

`{ category, urgent }`, or `null`.

## EXPLANATION

Each example is a separate call. Your solution must work for all of them.

### Example 1

```text
INPUT:  text = '{"category":"bug","urgent":true,"note":"crash"}'
OUTPUT: { category: "bug", urgent: true }
```

It is JSON with a correct `category` and `urgent`. `note` is not a ticket field, so it is dropped.

### Example 2

````text
INPUT:  text = '```json
               {"category":"billing","urgent":false}
               ```'
OUTPUT: { category: "billing", urgent: false }
````

Without the ```` ```json ```` and ```` ``` ```` lines, the rest is a correct ticket.

### Example 3

```text
INPUT:  text = "I can't help with that"
OUTPUT: null
```

The text is not JSON at all (`JSON.parse` throws on it).

### Example 4

```text
INPUT:  text = '{"category":"pizza","urgent":true}'
OUTPUT: null
```

It is JSON, but `"pizza"` is not one of the categories in `ticketSchema`.
