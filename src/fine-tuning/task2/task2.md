# Clean the Examples

**Task ID:** FT-002 · **File:** `src/fine-tuning/task2/task2.ts` · **Tests:** `npm run test:ft:2`

## REQUIREMENT

A fine-tuning file has one JSON per line; bad and repeated lines make the model worse. Write `cleanExamples(file)`: read every line as JSON; skip lines that are not valid JSON and lines whose `question` you already have; return the rest.

## Example 1

```text
INPUT:  file = '{"question":"Hi","answer":"Hello"}
               {not json
               {"question":"Hi","answer":"Hey"}
               {"question":"Bye","answer":"See you"}'
OUTPUT: [ { question: "Hi", answer: "Hello" }, { question: "Bye", answer: "See you" } ]
```

**Explanation:** line 2 is not JSON; line 3 repeats the question "Hi".
