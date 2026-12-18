// Runs your function with the example from task27.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:27   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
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

await tryIt(() => compare(cases, answerA, answerB), { a: 2, b: 2, winner: "tie" });
