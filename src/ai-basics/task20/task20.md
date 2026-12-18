# Hide the Emails

**Task ID:** BASIC-020 · **Level:** 1 · **File:** `src/ai-basics/task20/task20.ts` · **Tests:** `npm run test:basics:20`

Personal data should not go to the model. Replace it before the call.

## Explanation

The model doesn't need the real email to answer. It only needs to know that two emails are the same, and this is why they get numbers.

`replace` can take a function instead of a text. The function gets every match and returns what to put in its place.

## hideEmails(text)

**REQUIREMENT:** Replace the first email with `[EMAIL_1]`, the next different one with `[EMAIL_2]`, and so on. The same email always gets the same number. Every call of `hideEmails` starts again from 1. The regex `EMAIL` is in the starter.

| INPUT | OUTPUT |
| --- | --- |
| `Write to ann@x.com` | `Write to [EMAIL_1]` |
| `ann@x.com, bob@x.com, ann@x.com` | `[EMAIL_1], [EMAIL_2], [EMAIL_1]` |
| `No emails here` | `No emails here` |

## See your logs

Put `console.log(...)` anywhere in your function and run `npm run try:basics:20`. It runs only your function with the example above, without the tests, and prints your logs, `OUTPUT` (what your function returned, or the error it threw) and `EXPECTED`. To try other data, change it in `try.ts` in this folder.

With `npm run test:basics:20`, your logs are under every test, in the lines that start with `LOG:`.
