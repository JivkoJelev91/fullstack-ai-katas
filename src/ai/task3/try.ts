// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:ai:3   Example 2: npm run try:ai:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { toOpenAI } from "./task3";

await tryExample(1, {
  1: () => toOpenAI([{ type: "text", text: "What is this?" }, { type: "image", url: "cat.png" }]),
  2: () => toOpenAI([{ type: "image", url: "a.png" }, { type: "text", text: "Hi" }]),
  3: () => toOpenAI([]),
});
