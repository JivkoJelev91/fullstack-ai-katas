// Runs your function with one example from task7.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:rag:7   Example 2: npm run try:rag:7 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { chunks, score } from "./reranker";
import { rerank } from "./task7";

await tryExample(1, {
  1: () => rerank("My phone is broken. What now?", chunks, score, 2),
  2: () => rerank("The battery is empty", chunks, score, 1),
  3: () => rerank("Tell me about phones", chunks, score, 2),
  4: () => rerank("My phone is broken. What now?", chunks, score, 10),
  5: () => rerank("My phone is broken. What now?", [], score, 2),
});
