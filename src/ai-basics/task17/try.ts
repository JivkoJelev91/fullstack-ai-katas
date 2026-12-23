// Runs your function with one example from task17.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:17   Example 2: npm run try:basics:17 2   (for F5, change the number after tryExample)
import { fakeLLM, tryExample } from "../try-helpers";
import { judge } from "./task17";

await tryExample(1, {
  1: () => judge("Go away", "Be polite", fakeLLM("FAIL: It is rude.")),
  2: () => judge("Hi", "Be polite", fakeLLM("  PASS  ")),
  3: () => judge("Hi", "Be polite", fakeLLM("FAIL: Too long: 5 lines")),
  4: () => judge("Hi", "Be polite", fakeLLM("I think PASS")),
});
