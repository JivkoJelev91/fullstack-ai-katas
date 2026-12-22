# Save or Update

**Task ID:** BACKEND-026 · **File:** `src/backend/task26/task26.ts` · **Tests:** `npm run test:backend:26`

## REQUIREMENT

Write `saveSetting(db, key, value)`: save the setting in `settings` (`key` is the primary key, `value`); if the key is already there, change its value. One query: `INSERT ... ON CONFLICT (key) DO UPDATE SET ...`.

## Example 1

```text
INPUT:  settings = []; saveSetting(db, "theme", "dark")
OUTPUT: settings = [ { key: "theme", value: "dark" } ]
```

## Example 2

```text
INPUT:  settings = [ { key: "theme", value: "dark" } ]; saveSetting(db, "theme", "light")
OUTPUT: settings = [ { key: "theme", value: "light" } ]
```

**Explanation:** one row, not two: the conflict on `key` updates it.
