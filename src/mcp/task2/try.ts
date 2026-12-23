// Runs your server with one example from task2.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:mcp:2   Example 2: npm run try:mcp:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { orders } from "./shop";

const show = async (results: Promise<unknown>) => { await results; };

await tryExample(1, {
  1: () => show(orders([["pen", 3]], [["pen", 2], ["pen", 2]])),
  2: () => show(orders([["pen", 3]], [["pen", 3], ["pen", 1]])),
  3: () => show(orders([["pen", 1]], [["car", 1]])),
  4: () => show(orders([["pen", 3]], [["pen", 5], ["pen", 3]])),
});
