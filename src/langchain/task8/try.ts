// Runs your function with one example from task8.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:8   Example 2: npm run try:langchain:8 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { graph } from "./task8";

await tryExample(1, {
  1: () => graph.invoke({ question: "Hi" }),
  2: () => graph.invoke({ question: "Where is my order?", log: ["started"] }),
  3: () => graph.invoke({ question: "Bye", log: ["started", "user: Ann"] }),
});
