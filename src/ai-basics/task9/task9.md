# Split a Text into Chunks

**Task ID:** BASIC-009 · **Level:** 1 · **File:** `src/ai-basics/task9/task9.ts` · **Tests:** `npm run test:basics:9`

A long document is split into small pieces (chunks) before search. Neighbouring chunks repeat a few words (overlap), so that a sentence cut in the middle is still whole in one of them.

## splitText(text, size, overlap)

**REQUIREMENT:** Split the text into chunks of `size` words. Every next chunk starts with the last `overlap` words of the previous one. Stop when a chunk reaches the end of the text. `overlap` is always smaller than `size`.

| text | size | overlap | OUTPUT |
| --- | --- | --- | --- |
| `a b c d` | 2 | 0 | `["a b", "c d"]` |
| `a b c d e` | 3 | 1 | `["a b c", "c d e"]` |
| `a b c d e f` | 3 | 1 | `["a b c", "c d e", "e f"]` |
| `a b` | 5 | 1 | `["a b"]` |

The words are separated by one space. The text is never empty.
