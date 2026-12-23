// Runs your function with one example from task9.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:9   Example 2: npm run try:langchain:9 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { buildGraph } from "./task9";

await tryExample(1, {
  1: () => buildGraph().invoke({ city: "Varna" }),
  2: () => buildGraph().invoke({ city: "Sofia" }),
});
