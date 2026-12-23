// Runs your middleware with one example from task21.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:backend:21   Example 2: npm run try:backend:21 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { logsOf } from "./play";

await tryExample(1, {
  1: () => logsOf([["GET", "/hello"]]),
  2: () => logsOf([["GET", "/nothing"]]),
  3: () => logsOf([["POST", "/notes"]]),
  4: () => logsOf([["DELETE", "/notes"], ["POST", "/notes"]]),
  5: () => logsOf([["GET", "/hello?name=ann"]]),
});
