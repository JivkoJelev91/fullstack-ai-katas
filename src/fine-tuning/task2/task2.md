# Clean the Examples

**Task ID:** FT-002 · **File:** `src/fine-tuning/task2/task2.ts` · **Tests:** `npm run test:ft:2` · **Try:** F5 or `npm run try:ft:2`

## REQUIREMENT

The examples for fine-tuning (training a model more on your own examples) are kept in one text: every line is one example, written as JSON. Broken and repeated lines make the model worse. Write `cleanExamples(file)`: return the good examples as objects, in the order of the lines.

- A line that is not valid JSON is skipped.
- A line with the same `question` as an earlier good line is skipped, also when its `answer` is different. So the first one stays.

Every line that is valid JSON has a `question` and an `answer`. In the examples `file` is shown as `console.log(file)` prints it; between the lines there is `"\n"`.

## Example 1

```text
INPUT:  file =
        {"question":"Hi","answer":"Hello"}
        {not json
        {"question":"Hi","answer":"Hey"}
        {"question":"Bye","answer":"See you"}
OUTPUT: [ { question: "Hi", answer: "Hello" }, { question: "Bye", answer: "See you" } ]
```

**Explanation:** line 2 is not valid JSON; line 3 has the question "Hi" again, so the first answer, "Hello", stays.

## Example 2

```text
INPUT:  file =
        {"question":"Open on Sunday?","answer":"No"}
        {"question":"Do you ship?","answer":"Yes"}
OUTPUT: [ { question: "Open on Sunday?", answer: "No" }, { question: "Do you ship?", answer: "Yes" } ]
```

**Explanation:** both lines are good, so nothing is skipped.

## Example 3

```text
INPUT:  file =
        {
        hello
        {"question"
OUTPUT: []
```

**Explanation:** no line is valid JSON.

## Example 4

```text
INPUT:  file =
        oops
        {"question":"Price?","answer":"5 euros"}
        {"question":"Price?","answer":"6 euros"}
        {"question":"Price?","answer":"7 euros"}
        {
OUTPUT: [ { question: "Price?", answer: "5 euros" } ]
```

**Explanation:** three lines ask the same; the first one stays. The first and the last line are broken.

## See your logs

Put `console.log` anywhere in `task2.ts`, then run `npm run try:ft:2` (or open `task2.ts` and press **F5**). It runs Example 1 once and shows only your `console.log`. For another example, add its number: `npm run try:ft:2 2`.
