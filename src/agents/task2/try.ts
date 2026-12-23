// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:2   Example 2: npm run try:agents:2 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { checkTool } from "./task2";

await tryExample(1, {
  1: () => checkTool(["read"], { right: "read", dangerous: false }, false),
  2: () => checkTool(["read"], { right: "delete", dangerous: true }, true),
  3: () => checkTool(["delete"], { right: "delete", dangerous: true }, false),
  4: () => checkTool(["delete"], { right: "delete", dangerous: true }, true),
  5: () => checkTool(["write"], { right: "delete", dangerous: true }, false),
  6: () => checkTool(["read", "delete"], { right: "read", dangerous: false }, false),
});
