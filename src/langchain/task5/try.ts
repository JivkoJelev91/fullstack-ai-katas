// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:5   Example 2: npm run try:langchain:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { buildGraph } from "./task5";

await tryExample(1, {
  1: () => buildGraph().invoke({ text: "  hello " }),
  2: () => buildGraph().invoke({ text: "   Good day   " }),
  3: () => buildGraph().invoke({ text: "ok" }),
});
