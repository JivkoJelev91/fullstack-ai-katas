// Runs your function with one example from task7.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:agents:7   Example 2: npm run try:agents:7 2   (for F5, change the number after tryExample)
import { realOr, tryExample } from "../../ai-basics/try-helpers";
import { llm, question } from "./fake-agents";
import { delegate } from "./task7";

await tryExample(1, {
  1: () => delegate(question, ["Find a flight", "Find a hotel"], realOr(llm)),
  2: () => delegate(question, ["Find a hotel"], realOr(llm)),
  3: () => delegate(question, ["Find a flight", "Find a museum", "Find a hotel"], realOr(llm)),
  4: () => delegate(question, ["Find a slow train", "Find a hotel"], realOr(llm)),
});
