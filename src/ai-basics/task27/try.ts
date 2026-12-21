// Runs your function with one example from task27.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:27   Example 2: npm run try:basics:27 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { compare } from "./task27";

const cases = [
  { question: "Capital of France?", expected: "Paris" },
  { question: "Capital of Italy?", expected: "Rome" },
  { question: "Capital of Spain?", expected: "Madrid" },
];
const fromTable = (name: string, answers: Record<string, string>) => async (question: string) => {
  console.log(`(${name} got ${JSON.stringify(question)} and answers ${JSON.stringify(answers[question])})`);
  return answers[question]!;
};
const answerA = fromTable("A", { "Capital of France?": "Paris", "Capital of Italy?": "It is Rome.", "Capital of Spain?": "Madrid" });
const answerB = fromTable("B", { "Capital of France?": " paris ", "Capital of Italy?": "Rome", "Capital of Spain?": "Barcelona" });

await tryExample(1, {
  1: () => compare(cases, answerA, answerB),
  2: () => compare([], answerA, answerB),
});
