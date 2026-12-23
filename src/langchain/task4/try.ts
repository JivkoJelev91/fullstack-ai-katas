// Runs your function with one example from task4.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:langchain:4   Example 2: npm run try:langchain:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { play } from "./play";

await tryExample(1, {
  1: () => play([["ann", ["Hi"]], ["ann", ["Bye"]], ["bob", ["Hello"]]]),
  2: () => play([["shop", ["Hi", "Are you there?"]], ["shop", ["Thanks"]]]),
  3: () => play([["ann", ["One"]], ["bob", ["Two"]], ["ann", ["Three"]]]),
});
