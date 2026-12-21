// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:5   Example 2: npm run try:basics:5 2   (for F5, change the number after tryExample)
import { fakeLLM, tryExample } from "../try-helpers";
import { askForTicket } from "./task5";

await tryExample(1, {
  1: () => askForTicket("I was charged twice", fakeLLM("Sure!", '{"category":"billing","urgent":false}')),
  2: () => askForTicket("The app crashes", fakeLLM('{"category":"bug","urgent":true}')),
  3: () => askForTicket("Hello?", fakeLLM("Hm", "Sorry!")),
  4: () => askForTicket("Help", fakeLLM('{"category":"pizza","urgent":true}', '{"category":"bug","urgent":true}')),
});
