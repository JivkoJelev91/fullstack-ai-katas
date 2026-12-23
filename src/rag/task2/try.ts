// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:rag:2   Example 2: npm run try:rag:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { whatChanged } from "./task2";

await tryExample(1, {
  1: () => whatChanged({ a: "cats", b: "dogs", c: "birds" }, { a: "cats", b: "wolves", d: "fish" }),
  2: () => whatChanged({ a: "cats" }, { a: "cats" }),
  3: () => whatChanged({ a: "cats" }, { b: "cats" }),
  4: () => whatChanged({ a: "cats", b: "dogs" }, { a: "lions", b: "wolves" }),
});
