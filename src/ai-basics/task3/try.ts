// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:3   Example 2: npm run try:basics:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { fitHistory } from "./task3";

const messages = [{ text: "A", tokens: 1 }, { text: "B", tokens: 5 }, { text: "C", tokens: 2 }, { text: "D", tokens: 3 }];

await tryExample(1, {
  1: () => fitHistory(messages, 6),
  2: () => fitHistory(messages, 10),
  3: () => fitHistory(messages, 11),
  4: () => fitHistory(messages, 2),
  5: () => fitHistory([], 6),
});
