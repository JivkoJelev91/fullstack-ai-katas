// Runs your function with one example from task24.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:24   Example 2: npm run try:basics:24 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { buildMessages } from "./task24";

const examples = [
  { input: "I love it", output: "positive" },
  { input: "It broke after a day", output: "negative" },
];

await tryExample(1, {
  1: () => buildMessages("Answer with one word: positive or negative.", examples, "Best purchase this year"),
  2: () => buildMessages("Answer with one word: positive or negative.", [], "Best purchase this year"),
});
