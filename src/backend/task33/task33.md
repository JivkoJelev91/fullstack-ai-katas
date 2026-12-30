# Move Money Between Two Accounts

**Task ID:** BACKEND-033 · **File:** `src/backend/task33/task33.ts` · **Tests:** `npm run test:backend:33` · **Server:** `npm run dev:backend:33` · **Try:** F5 or `npm run try:backend:33`

## REQUIREMENT

Moving money is two changes in the database: take it from one account, add it to the other. If only one of them happens, money disappears or appears from nothing. A **transaction** makes them one: both happen, or neither.

Finish `POST /transfers`: move `amount` from the account `fromAccount` to the account `toAccount`, in one transaction (`db.$transaction`).

- Both changes worked → `201` and `{ "accounts": <all accounts now> }`.
- The database refused one of them → `409` and `{ "error": "<any message>", "accounts": <all accounts now> }`. No balance is changed.

The database refuses a change when the balance would go below 0, or when the account is locked. The table doesn't show which account is locked: you find out only when you try to change it.

## What you get

- `db`: the Prisma client. `db.account` is the table: `name` and `balance`. The starter has an example of a transaction, with a shop.
- `fromAccount`, `toAccount`: the names of the two accounts, like `"card"` and `"savings"`. `amount`: how much to move, like `30`. All three are already read from the request.
- `readAccounts()`: ready in the starter. `await readAccounts()` gives `<all accounts now>`.

## Example 1

```text
DATABASE before the request:
  accounts = { card: 100, holiday: 40, savings: 50 }, locked = "holiday"

INPUT:  POST /transfers  { "fromAccount": "card", "toAccount": "savings", "amount": 30 }
OUTPUT: 201 { "accounts": { "card": 70, "holiday": 40, "savings": 80 } }
```

**Explanation:** 30 is taken from the card and added to the savings. Both changes worked, so both stay.

## Example 2

```text
DATABASE before the request:
  accounts = { card: 100, holiday: 40, savings: 50 }, locked = "holiday"

INPUT:  POST /transfers  { "fromAccount": "card", "toAccount": "holiday", "amount": 60 }
OUTPUT: 409 { "error": "Transfer failed", "accounts": { "card": 100, "holiday": 40, "savings": 50 } }
```

**Explanation:** the card has enough money, but nothing can be added to the locked holiday account. With a transaction the 60 are back in the card. Without one the card would have 40, the holiday account still 40, and 60 would be lost.

## Example 3

```text
DATABASE before the request:
  accounts = { card: 100, holiday: 40, savings: 50 }, locked = "holiday"

INPUT:  POST /transfers  { "fromAccount": "holiday", "toAccount": "card", "amount": 25 }
OUTPUT: 409 { "error": "Transfer failed", "accounts": { "card": 100, "holiday": 40, "savings": 50 } }
```

**Explanation:** now the locked account is the one that gives the money. Nothing can be taken from it, so the card must not get 25 either.

## Example 4

```text
DATABASE before the request:
  accounts = { card: 100, holiday: 40, savings: 50 }, locked = "holiday"

INPUT:  POST /transfers  { "fromAccount": "card", "toAccount": "savings", "amount": 500 }
OUTPUT: 409 { "error": "Transfer failed", "accounts": { "card": 100, "holiday": 40, "savings": 50 } }
```

**Explanation:** the card has only 100, and its balance can't go below 0. The savings must not get 500 either.

## See your logs

Put `console.log` anywhere in `task33.ts` and press F5, or run `npm run try:backend:33`. It sends the request of Example 1 once and shows your logs and `OUTPUT`, the response of your route. For Example 2: `npm run try:backend:33 2`. Log `await readAccounts()` before and after the transaction to see what changed. `npm run test:backend:33 2` runs only test 2 (= Example 2).

## Try it by hand

These are the four examples on a real port, with the same database and the same responses. Run `npm run dev:backend:33` and send the requests in `requests.http`. Every request starts again from the database of the examples, so the same request always gives the same response.

| Request you send | Response you get |
|---|---|
| `POST http://localhost:3000/transfers`, `{ "fromAccount": "card", "toAccount": "savings", "amount": 30 }` (Example 1) | `201 { "accounts": { "card": 70, "holiday": 40, "savings": 80 } }` |
| `POST http://localhost:3000/transfers`, `{ "fromAccount": "card", "toAccount": "holiday", "amount": 60 }` (Example 2) | `409 { "error": "Transfer failed", "accounts": { "card": 100, "holiday": 40, "savings": 50 } }` |
| `POST http://localhost:3000/transfers`, `{ "fromAccount": "holiday", "toAccount": "card", "amount": 25 }` (Example 3) | `409 { "error": "Transfer failed", "accounts": { "card": 100, "holiday": 40, "savings": 50 } }` |
| `POST http://localhost:3000/transfers`, `{ "fromAccount": "card", "toAccount": "savings", "amount": 500 }` (Example 4) | `409 { "error": "Transfer failed", "accounts": { "card": 100, "holiday": 40, "savings": 50 } }` |
