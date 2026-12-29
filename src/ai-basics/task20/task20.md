# Hide the Emails

**Task ID:** BASIC-020 · **File:** `src/ai-basics/task20/task20.ts` · **Tests:** `npm run test:basics:20` · **Try:** F5 or `npm run try:basics:20`

## REQUIREMENT

Personal data should not go to the model. Write `hideEmails(text)`: replace the first email with `[EMAIL_1]`, the next different one with `[EMAIL_2]`, and so on; the same email always gets the same number. Every call starts from 1. The regex `EMAIL` is in the starter; `replace` can take a function that gets every match and returns what to put instead.

## Example 1

```text
INPUT:  text = "Write to ann@x.com"
OUTPUT: "Write to [EMAIL_1]"
```

**Explanation:** there is one email, and it gets number 1.

## Example 2

```text
INPUT:  text = "ann@x.com, bob@x.com, ann@x.com"
OUTPUT: "[EMAIL_1], [EMAIL_2], [EMAIL_1]"
```

**Explanation:** ann appears again, so it gets its number 1 again.

## Example 3

```text
INPUT:  text = "No emails here"
OUTPUT: "No emails here"
```

**Explanation:** there is nothing to hide, so the text stays the same.

## Example 4

```text
INPUT:  text = "a@x.com b@x.com c@x.com"
OUTPUT: "[EMAIL_1] [EMAIL_2] [EMAIL_3]"
```

**Explanation:** this call starts from 1 again, not from where the call before stopped.

## Example 5

```text
INPUT:  text = "a@x.com b@x.com b@x.com a@x.com"
OUTPUT: "[EMAIL_1] [EMAIL_2] [EMAIL_2] [EMAIL_1]"
```

**Explanation:** there are two different emails. Each one keeps its number when it appears again.

## See your logs

Put `console.log` anywhere in `task20.ts`, then run `npm run try:basics:20` (or open `task20.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:basics:20 2`.
