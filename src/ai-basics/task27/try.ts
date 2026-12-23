// Runs your function with one example from task27.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:27   Example 2: npm run try:basics:27 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { answersFrom } from "./answers";
import { compare } from "./task27";

const cases = [
  { question: "Capital of France?", expected: "Paris" },
  { question: "Capital of Italy?", expected: "Rome" },
  { question: "Capital of Spain?", expected: "Madrid" },
];

await tryExample(1, {
  1: () =>
    compare(
      cases,
      answersFrom({ "Capital of France?": "Paris", "Capital of Italy?": "It is Rome.", "Capital of Spain?": "Madrid" }),
      answersFrom({ "Capital of France?": " paris ", "Capital of Italy?": "Rome", "Capital of Spain?": "Barcelona" }),
    ),
  2: () => compare(cases, answersFrom({ "Capital of France?": "Paris", "Capital of Italy?": "Rome", "Capital of Spain?": "Madrid" }), answersFrom({ "Capital of France?": "Lyon" })),
  3: () => compare(cases, answersFrom({ "Capital of Italy?": "ROME" }), answersFrom({ "Capital of Italy?": "rome", "Capital of Spain?": "  Madrid\n" })),
  4: () => compare([{ question: "Capital of France?", expected: "Paris" }], answersFrom({ "Capital of France?": "Paris, France" }), answersFrom({ "Capital of France?": "PARIS" })),
});
