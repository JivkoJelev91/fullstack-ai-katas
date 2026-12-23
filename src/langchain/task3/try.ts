// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:3   Example 2: npm run try:langchain:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { buildGraph } from "./task3";

await tryExample(1, {
  1: () => buildGraph().invoke({ number: 30 }),
  2: () => buildGraph().invoke({ number: 25 }),
  3: () => buildGraph().invoke({ number: 80 }),
  4: () => buildGraph().invoke({ number: 100 }),
  5: () => buildGraph().invoke({ number: 1 }),
});
