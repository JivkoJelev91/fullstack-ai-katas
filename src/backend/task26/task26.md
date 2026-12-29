# Save or Update

**Task ID:** BACKEND-026 · **File:** `src/backend/task26/task26.ts` · **Tests:** `npm run test:backend:26` · **Try:** F5 or `npm run try:backend:26`

## REQUIREMENT

The app keeps the user's settings in the table `settings(key, value)`; `key` is the primary key, so every key is there at most once. Write `saveSetting(db, key, value)`: if `key` is not in the table, add the row; if it is, change its `value`. The other rows stay as they are.

Do it with one `INSERT` query. A plain `INSERT` of a key that is already there throws. PostgreSQL lets you add `ON CONFLICT (<column>) DO UPDATE SET <column> = <new value>` after the `VALUES (...)`: instead of throwing, it changes the row that is already there. Inside that `SET`, `EXCLUDED.<column>` is the value you tried to insert. The values go in as `$1, $2`, never glued into the SQL text.

`saveSetting` returns nothing. OUTPUT is the rows of `settings` after the call, sorted by `key`.

## Example 1

```text
DATABASE before the call:
  settings = []

INPUT:  key = "theme", value = "dark"
OUTPUT: [ { key: "theme", value: "dark" } ]
```

**Explanation:** "theme" is not there, so it is added.

## Example 2

```text
DATABASE before the call:
  settings = [ { key: "theme", value: "dark" } ]

INPUT:  key = "theme", value = "light"
OUTPUT: [ { key: "theme", value: "light" } ]
```

**Explanation:** "theme" is there, so its value changes. Still one row, not two.

## Example 3

```text
DATABASE before the call:
  settings = [ { key: "lang", value: "en" },
               { key: "theme", value: "dark" } ]

INPUT:  key = "lang", value = "bg"
OUTPUT: [ { key: "lang", value: "bg" }, { key: "theme", value: "dark" } ]
```

**Explanation:** only the row of "lang" changes.

## Example 4

```text
DATABASE before the call:
  settings = [ { key: "theme", value: "dark" } ]

INPUT:  key = "name", value = "Ana's PC"
OUTPUT: [ { key: "name", value: "Ana's PC" }, { key: "theme", value: "dark" } ]
```

**Explanation:** a new key is added next to the old one, and the `'` in the value is saved as it is.

## See your logs

Put `console.log` anywhere in `task26.ts`, then run `npm run try:backend:26` (or open `task26.ts` and press **F5**). It runs Example 1 once and shows your `console.log` and the table after it. For another example, add its number: `npm run try:backend:26 2`.
