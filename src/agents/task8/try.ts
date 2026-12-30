// Runs your function with one example from task8.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:agents:8   Example 2: npm run try:agents:8 2   (for F5, change the number after tryExample)
import { realOr, tryExample } from "../../ai-basics/try-helpers";
import { llm } from "./fake-agents";
import { askSubagents } from "./task8";

await tryExample(1, {
  1: () => askSubagents(["Find a flight", "Find a hotel"], realOr(llm)),
  2: () => askSubagents(["Find a flight", "Find a museum", "Find a hotel"], realOr(llm)),
  3: () => askSubagents(["Find a museum", "Find a slow train"], realOr(llm)),
  4: () => askSubagents(["Find a museum", "Find a parking"], realOr(llm)),
});
