# Read JSON from the Model

**Task ID:** BASIC-004 · **File:** `src/ai-basics/task4/task4.ts` · **Tests:** `npm run test:basics:4` · **Try:** F5 or `npm run try:basics:4`

## REQUIREMENT

The model was asked to answer with a ticket in JSON. Write `readTicket(text)`: return the ticket with only `category` and `urgent`, or `null` if the answer is not a correct ticket. Sometimes the JSON is between a line ```` ```json ```` and a line ```` ``` ````. `ticketSchema` in the starter says what a correct ticket is.

## Example 1

```text
INPUT:  text = '{"category":"bug","urgent":true,"note":"crash"}'
OUTPUT: { category: "bug", urgent: true }
```

**Explanation:** a correct ticket. `note` is not a ticket field, so it is dropped.

## Example 2

````text
INPUT:  text = '```json
               {"category":"billing","urgent":false}
               ```'
OUTPUT: { category: "billing", urgent: false }
````

**Explanation:** without the ```` ```json ```` and ```` ``` ```` lines, the rest is a correct ticket.

## Example 3

```text
INPUT:  text = "I can't help with that"
OUTPUT: null
```

**Explanation:** not JSON at all (`JSON.parse` throws).

## Example 4

```text
INPUT:  text = '{"category":"pizza","urgent":true}'
OUTPUT: null
```

**Explanation:** JSON, but `"pizza"` is not a category in `ticketSchema`.

## Example 5

```text
INPUT:  text = '{"category":"bug"}'
OUTPUT: null
```

**Explanation:** `urgent` is missing. A string `"true"` instead of `true`, or JSON that is not an object (`["bug", true]`, `null`), is also `null`.

## See your logs

Put `console.log` anywhere in `task4.ts`, then run `npm run try:basics:4` (or open `task4.ts` and press **F5**). It calls `readTicket` once, with Example 1, and shows only your `console.log`. For another example, add its number: `npm run try:basics:4 2`.
