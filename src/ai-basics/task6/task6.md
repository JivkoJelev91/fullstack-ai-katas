# Collect a Stream

**Task ID:** BASIC-006 · **Level:** 1 · **File:** `src/ai-basics/task6/task6.ts` · **Tests:** `npm run test:basics:6`

A model can send its answer in small pieces while it writes. The screen shows the text that has arrived so far, and at the end you need the whole answer.

## collectStream(pieces, onText)

**REQUIREMENT:** Read the pieces one by one. After every piece, call `onText` with **all the text so far**. At the end, return the whole text.

**INPUT:** the pieces `"Hel"`, `"lo"`, `"!"`

**OUTPUT:**

| Piece | Call |
| --- | --- |
| `"Hel"` | `onText("Hel")` |
| `"lo"` | `onText("Hello")` |
| `"!"` | `onText("Hello!")` |
| end | return `"Hello!"` |

No pieces → return `""` and don't call `onText`.
