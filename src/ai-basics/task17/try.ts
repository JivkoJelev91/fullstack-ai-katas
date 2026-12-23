// Runs your function with one example from task17.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:17   Example 2: npm run try:basics:17 2   (for F5, change the number after tryExample)
// With "real" at the end, the model on your computer answers (npm run try:basics:17 1 real).
import { realOr, tryExample } from "../try-helpers";
import { judgeWrites } from "./judges";
import { judge } from "./task17";

const run = (answer: string, rule: string, text: string) => judge(answer, rule, realOr(judgeWrites(answer, rule, text)));

await tryExample(1, {
  1: () => run("Go away", "Be polite", "\nFAIL: It is rude.\n"),
  2: () => run("Thank you!", "Be polite", "  PASS  "),
  3: () => run("Hi", "Keep it short", "FAIL: Too long: 5 lines"),
  4: () => run("Hi", "Be polite", "I think PASS"),
  5: () => run("Hi", "Be polite", " PASS because it is nice "),
});
