// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ft:5   Example 2: npm run try:ft:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { toJsonl } from "./task5";

const examples = [
  { question: "Where is my order?", answer: "It arrives tomorrow." },
  { question: "Can I return it?", answer: "Yes, within 30 days." },
];

await tryExample(1, {
  1: () => toJsonl("You are a polite support agent.", examples),
  2: () => toJsonl("You are a polite support agent.", []),
});
