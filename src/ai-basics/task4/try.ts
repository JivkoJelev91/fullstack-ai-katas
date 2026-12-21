// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:4   Example 2: npm run try:basics:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { readTicket } from "./task4";

await tryExample(1, {
  1: () => readTicket('{"category":"bug","urgent":true}'),
  2: () => readTicket('```json\n{"category":"billing","urgent":false}\n```'),
  3: () => readTicket("I can't help with that"),
  4: () => readTicket('{"category":"pizza","urgent":true}'),
  5: () => readTicket('{"category":"bug"}'),
});
