# learned-explanations

> Every solved task gets a short "На какво те учи" explanation in the plan app (user, 2026-12-18)

`plan/learned.js` holds `window.LEARNED[<task id>]`: 3–4 items `[[label bg, label en], [text bg, text en]]`, in Bulgarian and English (the page shows the language picked with BG/EN in the header) ("Какво учи", "Как работи", "Защо е важно"; for BASIC-002 the user's favourite wording). The page shows them under a solved task, in a "На какво те учи" box next to "Отвори" (opens the code). Only solved tasks show it, so it is never a hint.

**Why:** the user liked the short explanation after BASIC-002 and wants to look back later at what every task taught them, and open the code.
**How to apply:** when a task's tests pass (and it is marked done), add its entry to `plan/learned.js` in the same style and republish the plan.
