// Runs your function with the example from task5.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:ft:5   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { toJsonl } from "./task5";

const examples = [
  { question: "Where is my order?", answer: "It arrives tomorrow." },
  { question: "Can I return it?", answer: "Yes, within 30 days." },
];

await tryIt(
  () => toJsonl("You are a polite support agent.", examples),
  [
    '{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Where is my order?"},{"role":"assistant","content":"It arrives tomorrow."}]}',
    '{"messages":[{"role":"system","content":"You are a polite support agent."},{"role":"user","content":"Can I return it?"},{"role":"assistant","content":"Yes, within 30 days."}]}',
  ].join("\n"),
);
