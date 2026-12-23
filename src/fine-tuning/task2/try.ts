// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ft:2   Example 2: npm run try:ft:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { cleanExamples } from "./task2";

await tryExample(1, {
  1: () => cleanExamples([
      '{"question":"Hi","answer":"Hello"}',
      '{not json',
      '{"question":"Hi","answer":"Hey"}',
      '{"question":"Bye","answer":"See you"}',
    ].join("\n")),
  2: () => cleanExamples([
      '{"question":"Open on Sunday?","answer":"No"}',
      '{"question":"Do you ship?","answer":"Yes"}',
    ].join("\n")),
  3: () => cleanExamples([
      '{',
      'hello',
      '{"question"',
    ].join("\n")),
  4: () => cleanExamples([
      'oops',
      '{"question":"Price?","answer":"5 euros"}',
      '{"question":"Price?","answer":"6 euros"}',
      '{"question":"Price?","answer":"7 euros"}',
      '{',
    ].join("\n")),
});
