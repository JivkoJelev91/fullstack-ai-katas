// Runs your function with one example from task11.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:11   Example 2: npm run try:basics:11 2   (for F5, change the number after tryExample)
import { fakeLLM, tryExample } from "../try-helpers";
import { answerFromSources } from "./task11";

const sources = ["Refunds take 5 days.", "Refunds are free."];

await tryExample(1, {
  1: () => answerFromSources("How long do refunds take?", sources, fakeLLM("5 days [1]")),
  2: () => answerFromSources("How long do refunds take?", [], fakeLLM("5 days [1]")),
});
