// Runs your function with one example from task7.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:7   Example 2: npm run try:langchain:7 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { runWithPerson } from "./person";

await tryExample(1, {
  1: () => runWithPerson(120, "yes"),
  2: () => runWithPerson(45, "no"),
  3: () => runWithPerson(300, "maybe later"),
});
