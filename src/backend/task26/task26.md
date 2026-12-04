# Save or Update

**Task ID:** BACKEND-026 · **Level:** 1 · **File:** `src/backend/task26/task26.ts` · **Tests:** `npm run test:backend:26`

A user saves a setting. If it is there, change it. If not, add it. SQL can do both in one query.

## Explanation

A normal `INSERT` fails when the primary key is already there. `ON CONFLICT (column) DO UPDATE SET ...`, written after it, says what to do instead.

## saveSetting(db, key, value)

**REQUIREMENT:** Save the setting in the table `settings`. Its columns are `key` (the primary key) and `value`.

| INPUT, one after the other | OUTPUT: the table |
| --- | --- |
| `saveSetting(db, "theme", "dark")` | `theme: dark` |
| `saveSetting(db, "theme", "light")` | `theme: light` (one row, not two) |
