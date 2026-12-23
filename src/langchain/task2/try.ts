// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:2   Example 2: npm run try:langchain:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { NotesRetriever } from "./task2";

await tryExample(1, {
  1: () => new NotesRetriever(["Buy milk", "Call Ann", "Sell milk", "Milk is cheap today"]).invoke("milk"),
  2: () => new NotesRetriever(["Buy milk", "Call Ann", "Sell milk", "Milk is cheap today"]).invoke("Sell milk"),
  3: () => new NotesRetriever(["Pay the rent", "Buy bread"]).invoke("pizza"),
});
